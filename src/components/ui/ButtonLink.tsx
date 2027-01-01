import { Link } from 'react-router'
import type { ButtonLinkProps } from '@/types'
import { cn } from '@/utils/cn'
import { buttonClasses } from './buttonStyles'

/** A link that looks like a button. Use for navigation; use Button for actions. */
export const ButtonLink = ({ variant, size, fullWidth, className, ...props }: ButtonLinkProps) => (
  <Link className={cn(buttonClasses({ variant, size, fullWidth }), className)} {...props} />
)
