import type { FilterGroupProps } from '@/types'

export const FilterGroup = ({ legend, children }: FilterGroupProps) => (
  <fieldset className="border-b border-border pb-5 last:border-b-0 last:pb-0">
    <legend className="mb-2 font-heading text-base font-semibold">{legend}</legend>
    {children}
  </fieldset>
)
