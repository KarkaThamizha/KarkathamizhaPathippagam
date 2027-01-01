import type { NavItem, SocialLink } from '../navigation'

export interface LogoProps {
  className?: string
}

export interface MainNavProps {
  items: NavItem[]
}

export interface NavDropdownProps {
  item: NavItem
}

export interface MobileMenuProps {
  open: boolean
  onClose: () => void
}

export interface SearchBarProps {
  /** Unique id; the header renders one search bar for mobile and one for desktop. */
  id: string
  className?: string
}

export interface CartLinkProps {
  count?: number
}

export type SocialLinksSize = 'sm' | 'md'

export interface SocialLinksProps {
  links: SocialLink[]
  size?: SocialLinksSize
  className?: string
}
