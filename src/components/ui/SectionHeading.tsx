import type { SectionHeadingProps } from '@/types'
import { cn } from '@/utils/cn'

/** Section title with the template's divider line. Give the parent section aria-labelledby={id}. */
export const SectionHeading = ({ id, title, as: Heading = 'h2', actions, className }: SectionHeadingProps) => (
  <div className={cn('mb-5 flex items-center gap-4', className)}>
    <Heading id={id} className="text-xl font-semibold tracking-tight md:text-2xl">
      {title}
    </Heading>
    <span aria-hidden="true" className="h-px flex-1 bg-border" />
    {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
  </div>
)
