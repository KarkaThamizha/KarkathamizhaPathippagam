import type { SectionProps, SectionSpacing } from '@/types'
import { cn } from '@/utils/cn'

const spacing: Record<SectionSpacing, string> = {
  none: '',
  sm: 'py-6 md:py-8',
  md: 'py-10 md:py-14',
  lg: 'py-14 md:py-20',
}

/** Vertical rhythm for page sections. Pair with Container for width. */
export const Section = ({ spacing: size = 'md', className, ...props }: SectionProps) => (
  <section className={cn(spacing[size], className)} {...props} />
)
