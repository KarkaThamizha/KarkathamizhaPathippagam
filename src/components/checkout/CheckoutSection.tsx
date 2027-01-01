import { useId } from 'react'
import type { CheckoutSectionProps } from '@/types'

/** A numbered block of the checkout form with a heading the section is labelled by. */
export const CheckoutSection = ({ step, title, children, aside }: CheckoutSectionProps) => {
  const headingId = useId()

  return (
    <section aria-labelledby={headingId} className="rounded-card border border-border bg-surface p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 id={headingId} className="flex items-center gap-3 text-lg font-semibold">
          <span
            aria-hidden="true"
            className="grid size-7 shrink-0 place-items-center rounded-pill bg-primary text-sm text-primary-foreground"
          >
            {step}
          </span>
          {title}
        </h2>
        {aside}
      </div>
      {children}
    </section>
  )
}
