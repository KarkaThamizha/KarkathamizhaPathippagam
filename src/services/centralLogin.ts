import type { AuthUser, IdTokenClaims, LoginRequestState, LoginReturn, TokenResponse } from '@/types'
import { storage, storageKeys } from '@/utils/storage'

/*
 * The central login: one login page for Karka Thamizha, Karka Nool and Publication.
 * The user goes to the login page (startLogin), comes back to /auth/callback with a one-time code,
 * and finishLogin exchanges that code for the login tokens (OpenID Connect with PKCE).
 */
const CLIENT_ID = 'publication-web'
const loginUrl = (import.meta.env.VITE_LOGIN_URL ?? '').trim().replace(/\/+$/, '')

const callbackUrl = () => `${window.location.origin}/auth/callback`

const base64Url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')

const randomText = () => base64Url(crypto.getRandomValues(new Uint8Array(32)))

/** Opens the login page, or the page for a new account. `returnTo` is handed back by finishLogin. */
export const startLogin = async (returnTo: LoginReturn = {}, register = false): Promise<void> => {
  if (!loginUrl) throw new Error('VITE_LOGIN_URL is not set')
  const verifier = randomText()
  const state = randomText()
  storage.setJSON(storageKeys.loginRequest, { verifier, state, returnTo } satisfies LoginRequestState)

  // An http address (QA) has no crypto.subtle; only the test servers accept "plain".
  const canHash = Boolean(crypto.subtle)
  const challenge = canHash
    ? base64Url(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier))))
    : verifier

  const query = new URLSearchParams({
    client_id: CLIENT_ID,
    redirect_uri: callbackUrl(),
    response_type: 'code',
    scope: 'openid email profile offline_access',
    state,
    code_challenge: challenge,
    code_challenge_method: canHash ? 'S256' : 'plain',
    ...(register && { prompt: 'create' }),
  })
  // replace: the Back button skips this step.
  window.location.replace(`${loginUrl}/connect/authorize?${query}`)
}

const requestTokens = async (fields: Record<string, string>): Promise<TokenResponse> => {
  const response = await fetch(`${loginUrl}/connect/token`, {
    method: 'POST',
    body: new URLSearchParams({ client_id: CLIENT_ID, ...fields }),
  })
  const body = (await response.json()) as TokenResponse
  // A refused token means that the login has ended; everything else is a problem of the server.
  if (!response.ok && body.error !== 'invalid_grant') throw new Error(body.error ?? 'Login failed')
  return body
}

const saveTokens = (tokens: TokenResponse) => {
  storage.set(storageKeys.accessToken, tokens.access_token)
  storage.set(storageKeys.refreshToken, tokens.refresh_token)
  if (tokens.id_token) storage.set(storageKeys.idToken, tokens.id_token)
}

const readClaims = (token: string): IdTokenClaims => {
  const part = (token.split('.')[1] ?? '').replace(/-/g, '+').replace(/_/g, '/')
  return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(part), (c) => c.charCodeAt(0)))) as IdTokenClaims
}

/** Called on /auth/callback. Saves the tokens and returns where to go next. */
export const finishLogin = async (search: string): Promise<LoginReturn> => {
  const answer = new URLSearchParams(search)
  const request = storage.getJSON<LoginRequestState>(storageKeys.loginRequest)
  storage.remove(storageKeys.loginRequest)

  const code = answer.get('code')
  if (!code || !request || request.state !== answer.get('state')) throw new Error('This login was not started here')

  const tokens = await requestTokens({
    grant_type: 'authorization_code',
    code,
    redirect_uri: callbackUrl(),
    code_verifier: request.verifier,
  })
  if (tokens.error) throw new Error(tokens.error)
  saveTokens(tokens)
  return request.returnTo
}

let refreshing: Promise<string | null> | null = null

/** The logged-in user, read from the saved id token. */
export const getSavedUser = (): AuthUser | null => {
  const idToken = storage.get(storageKeys.idToken)
  if (!idToken) return null
  try {
    const claims = readClaims(idToken)
    return { id: Number(claims.sub), name: claims.name, email: claims.email }
  } catch {
    return null
  }
}

/**
 * New access token, or null when the login has ended (logged out on another site, new password).
 * Throws when the login server can't be reached. Calls at the same moment share one request.
 */
export const refreshLogin = (): Promise<string | null> => {
  refreshing ??= requestTokens({
    grant_type: 'refresh_token',
    refresh_token: storage.get(storageKeys.refreshToken) ?? '',
  })
    .then((tokens) => {
      if (tokens.error) return null
      saveTokens(tokens)
      return tokens.access_token
    })
    .finally(() => {
      refreshing = null
    })
  return refreshing
}

/** The access token for a request, renewed when it has ended; null for a guest. */
export const currentToken = async (): Promise<string | null> => {
  const token = storage.get(storageKeys.accessToken)
  if (!token || !storage.get(storageKeys.refreshToken)) return token
  try {
    return (readClaims(token).exp ?? 0) * 1000 > Date.now() + 5000 ? token : await refreshLogin()
  } catch {
    return token // not readable, or the login server can't be reached
  }
}

export const clearTokens = (): void => {
  storage.remove(storageKeys.accessToken)
  storage.remove(storageKeys.refreshToken)
  storage.remove(storageKeys.idToken)
}

/**
 * Calls onEnded when the login has ended elsewhere: logged out on another website or in another tab, new password.
 * Asks the login server when the page opens and whenever the user comes back to it. Returns the function that stops this.
 */
export const watchLogin = (onEnded: () => void): (() => void) => {
  let lastCheck = 0
  const check = async () => {
    const used = storage.get(storageKeys.refreshToken)
    if (!used || document.visibilityState !== 'visible' || window.location.pathname === '/auth/callback') return
    if (Date.now() - lastCheck < 2000) return // a tab that is opened sends two events
    lastCheck = Date.now()
    const token = await refreshLogin().catch(() => undefined) // undefined: not reachable, the login may still be good
    // a new login may have been saved in the meantime
    if (token === null && storage.get(storageKeys.refreshToken) === used) onEnded()
  }
  const otherTab = (event: StorageEvent) => {
    if (event.key?.endsWith(storageKeys.refreshToken) && !event.newValue) onEnded()
  }
  void check()
  window.addEventListener('focus', check)
  document.addEventListener('visibilitychange', check)
  window.addEventListener('storage', otherTab)
  return () => {
    window.removeEventListener('focus', check)
    document.removeEventListener('visibilitychange', check)
    window.removeEventListener('storage', otherTab)
  }
}

/** Ends the login of all websites in this browser and comes back to the home page. */
export const logoutEverywhere = (): void => {
  const idToken = storage.get(storageKeys.idToken)
  clearTokens()
  if (!idToken) {
    window.location.assign('/')
    return
  }
  const query = new URLSearchParams({ id_token_hint: idToken, post_logout_redirect_uri: `${window.location.origin}/` })
  window.location.assign(`${loginUrl}/connect/logout?${query}`)
}
