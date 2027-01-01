import { paths, toCategory, toOffers } from '@/routes/paths'
import type { NavItem } from '@/types'

// TODO(content): Categories are carried over from the template. Replace with the real catalogue.
export const mainNav: NavItem[] = [
  { label: 'All Books', to: paths.books },
  { label: 'Fiction', to: toCategory('fiction') },
  { label: 'Non-fiction', to: toCategory('non-fiction') },
  { label: 'Poetry', to: toCategory('poetry') },
  { label: 'Children', to: toCategory('children') },
  { label: 'Textbooks', to: toCategory('textbooks') },
  { label: 'Deals & Offers', to: toOffers() },
  {
    label: 'More',
    to: paths.about,
    children: [
      { label: 'About Us', to: paths.about },
      { label: 'Blog', to: paths.blog },
      { label: 'Contact Us', to: paths.contact },
    ],
  },
]

/** Small links in the top bar (desktop) and at the bottom of the mobile menu. */
export const utilityNav: NavItem[] = [
  { label: 'My Account', to: paths.account },
  { label: 'Track Your Order', to: paths.orderTracking },
  { label: 'Blog', to: paths.blog },
  { label: 'Contact Us', to: paths.contact },
]

export const footerNav: NavItem[] = [
  { label: 'About Us', to: paths.about },
  { label: 'Customer Service', to: paths.contact },
  { label: 'Track Your Order', to: paths.orderTracking },
  { label: 'Blog', to: paths.blog },
]
