export interface AuthUser {
  id: number
  name: string
  email: string
}

/** Where to go after the login. */
export interface LoginReturn {
  from?: string
}

/** Kept in the browser while the user is on the central login page. */
export interface LoginRequestState {
  verifier: string
  state: string
  returnTo: LoginReturn
}

export interface TokenResponse {
  access_token: string
  refresh_token: string
  id_token: string
  /** Set instead of the tokens when the request was refused. */
  error?: string
}

export interface IdTokenClaims {
  sub: string
  name: string
  email: string
  /** End of the token, in seconds since 1970. */
  exp?: number
}

export interface AuthContextValue {
  /** null = guest. */
  user: AuthUser | null
  /** Shows the user after finishLogin has saved the tokens. */
  loginSuccess: () => void
  /** Logs out of all websites in this browser and returns to the home page. */
  logout: () => void
}
