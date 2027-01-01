import type { ButtonSize, ButtonStyleOptions, ButtonVariant, IconButtonSize } from '@/types'
import { cn } from '@/utils/cn'

const base =
  'inline-flex items-center justify-center gap-2 rounded-control font-medium whitespace-nowrap transition-colors select-none disabled:pointer-events-none disabled:opacity-50'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
  secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
  accent: 'bg-accent text-accent-foreground hover:bg-accent/90',
  outline: 'border border-border bg-surface text-foreground hover:bg-surface-muted',
  ghost: 'text-current hover:bg-foreground/10',
}

// `md` and `lg` keep a 40px+ touch target; `sm` is for dense desktop UI.
const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
}

const iconSizes: Record<IconButtonSize, string> = {
  sm: 'size-9',
  md: 'size-10',
}

export const buttonClasses = ({ variant = 'primary', size = 'md', fullWidth = false }: ButtonStyleOptions = {}) =>
  cn(base, variants[variant], sizes[size], fullWidth && 'w-full')

export const iconButtonClasses = (variant: ButtonVariant = 'ghost', size: IconButtonSize = 'md') =>
  cn(base, variants[variant], iconSizes[size], 'relative p-0')
