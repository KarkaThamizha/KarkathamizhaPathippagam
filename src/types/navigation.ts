export interface NavItem {
  label: string
  to: string
  /** Sub-links shown in a dropdown (desktop) or nested list (mobile menu). */
  children?: NavItem[]
}

export type SocialPlatform = 'facebook' | 'instagram' | 'twitter' | 'youtube' | 'linkedin'

export interface SocialLink {
  platform: SocialPlatform
  url: string
  /** Accessible name, e.g. "Karka Thamizha Pathippagam on Facebook". */
  label: string
}
