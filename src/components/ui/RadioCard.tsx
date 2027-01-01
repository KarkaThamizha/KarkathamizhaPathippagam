import type { RadioCardProps } from '@/types'
import { cn } from '@/utils/cn'

/** A radio option drawn as a selectable card (delivery and payment choices). Group them in a fieldset. */
export const RadioCard = ({ title, description, aside, icon: CardIcon, className, ...props }: RadioCardProps) => (
  <label
    className={cn(
      'flex cursor-pointer items-start gap-3 rounded-card border border-border bg-surface p-4 transition-colors hover:border-foreground/30',
      'has-checked:border-primary has-checked:bg-secondary/40 has-checked:ring-1 has-checked:ring-primary',
      'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring',
      'has-disabled:cursor-not-allowed has-disabled:opacity-60',
      className,
    )}
  >
    <input type="radio" className="mt-1 size-4 shrink-0 accent-primary" {...props} />
    {CardIcon && <CardIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-muted-foreground" />}
    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
      <span className="font-medium">{title}</span>
      {description && <span className="text-sm text-muted-foreground">{description}</span>}
    </span>
    {aside && <span className="shrink-0 text-sm font-semibold">{aside}</span>}
  </label>
)
