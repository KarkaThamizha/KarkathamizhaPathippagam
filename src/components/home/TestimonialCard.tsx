import { LuQuote } from 'react-icons/lu'
import type { TestimonialCardProps } from '@/types'

export const TestimonialCard = ({ testimonial }: TestimonialCardProps) => (
  <figure className="flex h-full flex-col gap-4 rounded-card border border-border bg-surface p-5">
    <LuQuote aria-hidden="true" className="size-7 text-accent" />
    <blockquote className="flex-1 text-sm leading-relaxed">
      <p>{testimonial.quote}</p>
    </blockquote>
    <figcaption className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="grid size-10 shrink-0 place-items-center rounded-pill bg-secondary text-sm font-semibold text-secondary-foreground"
      >
        {testimonial.name[0]}
      </span>
      <span className="flex flex-col leading-tight">
        <span className="font-semibold">{testimonial.name}</span>
        <span className="text-sm text-muted-foreground">{testimonial.role}</span>
      </span>
    </figcaption>
  </figure>
)
