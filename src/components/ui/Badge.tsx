import type { BadgeProps, BadgeVariant } from '@/types'
import { cn } from '@/utils/cn'

const variants: Record<BadgeVariant, string> = {
  primary: 'bg-primary text-primary-foreground',
  accent: 'bg-accent text-accent-foreground',
  neutral: 'bg-surface-muted text-muted-foreground',
  success: 'bg-success text-success-foreground',
  danger: 'bg-danger text-danger-foreground',
}

export const Badge = ({ variant = 'neutral', className, ...props }: BadgeProps) => (
  <span
    className={cn(
      'inline-flex items-center rounded-pill px-2.5 py-0.5 text-xs font-semibold tracking-wide uppercase',
      variants[variant],
      className,
    )}
    {...props}
  />
)
