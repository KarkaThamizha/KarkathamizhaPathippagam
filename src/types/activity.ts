/** Page analytics: see `utils/pageTracker`. */
export interface PageTrackerOptions {
  /** Ends with a slash, as in the environment file. */
  apiUrl: string
  loginUrl: string
  token: () => Promise<string | null>
  savedToken: () => string | null
  getVisitor: () => string | null
  setVisitor: (visitor: string) => void
}

export interface PageTracker {
  open: (path: string) => void
  stop: () => void
}

export interface TrackedPage {
  about: {
    key: string
    page: string
    referrer: string | null
    utmSource: string | null
    utmMedium: string | null
    utmCampaign: string | null
  }
  title: string | null
  oldTitle: string
  /** Milliseconds: in use, and already reported. */
  active: number
  sent: number
  lastActive: number
}
