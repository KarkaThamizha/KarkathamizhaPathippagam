/** The visitor's cookie choice as saved in the browser. */
export interface CookieConsentChoice {
  necessary: true
  analytics: boolean
  savedAt: string
  version: number
}
