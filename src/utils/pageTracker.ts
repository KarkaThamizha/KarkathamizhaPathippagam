import type { PageTracker, PageTrackerOptions, TrackedPage } from '@/types'
import { tabStorage } from './storage'

/**
 * Reports the opened pages of this website to the page analytics of the admin.
 *
 * Each opened page has its own random key and is one record. Its active time is sent about one second after it opens,
 * every 30 seconds while it is used, and when it is left or hidden. Every message holds the whole time so far,
 * so a lost message does no harm. The time stops while the tab is hidden, and after 5 minutes without any input.
 * Each tab counts for itself. The API decides who the user is, which visit a page belongs to, and when a visit ends.
 */
const HEARTBEAT = 30_000
const IDLE = 5 * 60_000
/** After this time without activity the same page counts as a new visit. The API uses the same time. */
const VISIT_ENDS = 30 * 60_000
const INPUTS = ['pointerdown', 'pointermove', 'keydown', 'scroll', 'touchstart', 'wheel'] as const
/** Pages of the login: their address can hold a secret code. */
const PRIVATE = /^\/(auth\/|login|reset-?password|forgot-?password)/i

const TAB_KEY = 'activityTab'
const tabNumber = (): number => {
  const known = Number(tabStorage.get(TAB_KEY))
  if (known > 0) return known
  const made = Math.floor(Math.random() * 2_000_000_000) + 1
  tabStorage.set(TAB_KEY, String(made))
  return made
}

/** crypto.randomUUID is missing on an http address (QA). */
const newKey = (): string => {
  const bytes = crypto.getRandomValues(new Uint8Array(16))
  bytes[6] = (bytes[6]! & 0x0f) | 0x40
  bytes[8] = (bytes[8]! & 0x3f) | 0x80
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
  return hex.replace(/^(.{8})(.{4})(.{4})(.{4})/, '$1-$2-$3-$4-')
}

/** Where the visitor came from, without the query string. Our own login page is not a source. */
const cameFrom = (loginUrl: string): string | null => {
  try {
    const from = new URL(document.referrer)
    if (from.origin === window.location.origin) return PRIVATE.test(from.pathname) ? null : from.pathname
    return loginUrl && from.origin === new URL(loginUrl).origin ? null : from.origin + from.pathname
  } catch {
    return null
  }
}

/** `token` may renew an ended login first; `savedToken` must answer at once, for the moment when the page is closed. */
export const startPageTracker = ({ apiUrl, loginUrl, token, savedToken, getVisitor, setVisitor }: PageTrackerOptions): PageTracker => {
  const tab = tabNumber()
  let view: TrackedPage | null = null
  let previous = cameFrom(loginUrl)
  let campaign = new URLSearchParams(window.location.search)
  let seenTitle = '' // while the page before was open: a new page may set its title before `open` is called
  let lastTick = Date.now()
  let lastInput = Date.now()
  let queue: Promise<void> = Promise.resolve()

  const post = async (page: TrackedPage, seconds: number, login: string | null): Promise<void> => {
    try {
      const response = await fetch(`${apiUrl}Activity/Track`, {
        method: 'POST',
        keepalive: true, // also arrives when the page is closed
        signal: AbortSignal.timeout(10_000),
        headers: { 'Content-Type': 'application/json', ...(login && { Authorization: `Bearer ${login}` }) },
        body: JSON.stringify({ ...page.about, title: page.title, seconds, tab, visitor: getVisitor() }),
      })
      const answer = (await response.json()) as { visitor?: string | null }
      if (answer.visitor) setVisitor(answer.visitor)
    } catch {
      // Not reachable: the next message holds the whole time again. The visitor never notices.
    }
  }

  const send = (leaving = false): void => {
    if (!view || view.active < 1000 || view.active === view.sent) return
    const page = view
    const seconds = Math.round(page.active / 1000)
    page.sent = page.active
    if (leaving) void post(page, seconds, savedToken())
    else queue = queue.then(async () => post(page, seconds, await token().catch(() => null))) // in order: the first answer brings the visitor number
  }

  const begin = (path: string, oldTitle: string): void => {
    const utm = (name: string) => campaign.get(`utm_${name}`)
    view = {
      about: { key: newKey(), page: path, referrer: previous, utmSource: utm('source'), utmMedium: utm('medium'), utmCampaign: utm('campaign') },
      title: null, oldTitle, active: 0, sent: 0, lastActive: Date.now(),
    }
  }

  /** Adds the time since the last call, when the page is visible and in use. */
  const count = (): void => {
    const now = Date.now()
    const passed = Math.min(now - lastTick, 5000) // the computer was asleep
    lastTick = now
    if (!view || document.visibilityState === 'hidden') return
    if (now - lastInput > IDLE) {
      send()
      return
    }
    if (now - view.lastActive > VISIT_ENDS) {
      previous = null
      campaign = new URLSearchParams()
      begin(view.about.page, '')
      return
    }
    view.active += passed
    view.lastActive = now
    if (view.sent === 0 || view.active - view.sent >= HEARTBEAT) send()
  }

  const tick = (): void => {
    count()
    // a page without its own title would still show the title of the page before
    if (view && document.title && document.title !== view.oldTitle) view.title = document.title
    seenTitle = document.title
  }

  const onInput = (): void => { lastInput = Date.now(); }
  const onVisibility = (): void => {
    if (document.visibilityState === 'hidden') {
      leave()
    } else {
      lastTick = Date.now()
      lastInput = Date.now()
    }
  }
  const leave = (): void => {
    // the page is hidden already, but it was visible until now
    if (view && Date.now() - lastInput <= IDLE) view.active += Math.min(Date.now() - lastTick, 1000)
    lastTick = Date.now()
    send(true)
  }
  const onPageHide = (): void => { if (document.visibilityState !== 'hidden') leave(); }

  const timer = window.setInterval(tick, 1000)
  INPUTS.forEach((name) => window.addEventListener(name, onInput, { passive: true, capture: true }))
  document.addEventListener('visibilitychange', onVisibility)
  window.addEventListener('pagehide', onPageHide)

  return {
    open: (path) => {
      if (view?.about.page === path) return // only the query string has changed
      count()
      send()
      if (view) {
        previous = view.about.page
        campaign = new URLSearchParams()
      }
      view = null
      lastInput = Date.now()
      if (!PRIVATE.test(path)) begin(path, seenTitle)
    },
    stop: () => {
      window.clearInterval(timer)
      INPUTS.forEach((name) => window.removeEventListener(name, onInput, { capture: true }))
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pagehide', onPageHide)
      view = null
    },
  }
}
