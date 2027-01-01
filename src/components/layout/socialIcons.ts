import type { IconType } from 'react-icons'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter, FaYoutube } from 'react-icons/fa6'
import type { SocialPlatform } from '@/types'

/** Brand icons come from Font Awesome 6 (react-icons/fa6); everything else uses Lucide. */
export const socialIcons: Record<SocialPlatform, IconType> = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  twitter: FaXTwitter,
  youtube: FaYoutube,
  linkedin: FaLinkedinIn,
}
