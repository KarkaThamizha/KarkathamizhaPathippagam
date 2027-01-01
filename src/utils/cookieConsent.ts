import type { CookieConsentChoice } from '@/types'
import { storage, storageKeys } from './storage'

/** A higher number asks every visitor again. */
const VERSION = 1
const CHANGED = 'cookie-consent-updated'
const OPEN_SETTINGS = 'open-cookie-settings'

// Used when the browser does not allow saving, or the visitor has not accepted analytics cookies.
let choiceOfThisVisit: boolean | null = null
let visitorOfThisVisit: string | null = null

/** true: accepted, false: rejected, null: not asked yet. */
export const getAnalyticsChoice = (): boolean | null => {
  const saved = storage.getJSON<CookieConsentChoice>(storageKeys.cookieConsent)
  return saved?.version === VERSION && typeof saved.analytics === 'boolean' ? saved.analytics : choiceOfThisVisit
}

export const saveAnalyticsChoice = (analytics: boolean): void => {
  choiceOfThisVisit = analytics
  storage.setJSON<CookieConsentChoice>(storageKeys.cookieConsent, {
    necessary: true,
    analytics,
    savedAt: new Date().toISOString(),
    version: VERSION,
  })
  if (!analytics) {
    visitorOfThisVisit = null
    storage.remove(storageKeys.searchVisitor)
  }
  window.dispatchEvent(new Event(CHANGED))
}

export const onAnalyticsChoice = (changed: () => void): (() => void) => {
  window.addEventListener(CHANGED, changed)
  window.addEventListener('storage', changed) // changed in another tab
  return () => {
    window.removeEventListener(CHANGED, changed)
    window.removeEventListener('storage', changed)
  }
}

export const openCookieSettings = (): void => {
  window.dispatchEvent(new Event(OPEN_SETTINGS))
}

export const onOpenCookieSettings = (open: () => void): (() => void) => {
  window.addEventListener(OPEN_SETTINGS, open)
  return () => window.removeEventListener(OPEN_SETTINGS, open)
}

/**
 * The random, signed number that the API gives to a visitor. It tells that two visits come from the same browser and
 * says nothing about the person. Kept in the browser only with permission, otherwise until the page is closed.
 */
export const getVisitor = (): string | null =>
  (getAnalyticsChoice() ? storage.get(storageKeys.searchVisitor) : null) ?? visitorOfThisVisit

export const setVisitor = (visitor: string): void => {
  visitorOfThisVisit = visitor
  if (getAnalyticsChoice()) storage.set(storageKeys.searchVisitor, visitor)
  else storage.remove(storageKeys.searchVisitor)
}
