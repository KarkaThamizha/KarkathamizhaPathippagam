import type { SiteConfig } from '@/types'

// TODO(content): Replace placeholder contact details, URL and social links with the real ones.
export const site: SiteConfig = {
  name: 'Karka Thamizha Pathippagam',
  shortName: 'Karka Pathippagam',
  tagline: 'Books worth learning from',
  description:
    'Karka Thamizha Pathippagam: a wide selection of books on thousands of topics at fair prices for every book lover.',
  url: 'https://example.com',
  locale: 'en-IN',
  currency: 'INR',
  contact: {
    address: '12, Placeholder Street, Chennai, Tamil Nadu 600001',
    phones: ['+91 00000 00000'],
    emails: ['info@example.com'],
    openingHours: [
      { days: 'Monday to Friday', hours: '9:00 to 18:00' },
      { days: 'Saturday', hours: '9:00 to 14:00' },
      { days: 'Sunday', hours: 'Closed' },
    ],
  },
  socialLinks: [
    { platform: 'facebook', url: 'https://facebook.com/', label: 'Facebook' },
    { platform: 'instagram', url: 'https://instagram.com/', label: 'Instagram' },
    { platform: 'twitter', url: 'https://x.com/', label: 'X (Twitter)' },
    { platform: 'youtube', url: 'https://youtube.com/', label: 'YouTube' },
  ],
}
