import type { SocialLink } from './navigation'

export interface OpeningHours {
  days: string
  hours: string
}

export interface ContactInfo {
  address: string
  phones: string[]
  emails: string[]
  openingHours: OpeningHours[]
}

export interface SiteConfig {
  name: string
  shortName: string
  tagline: string
  description: string
  /** Absolute origin used for canonical URLs, e.g. https://example.com */
  url: string
  /** BCP 47 locale for number and date formatting. */
  locale: string
  /** ISO 4217 currency code. */
  currency: string
  contact: ContactInfo
  socialLinks: SocialLink[]
}
