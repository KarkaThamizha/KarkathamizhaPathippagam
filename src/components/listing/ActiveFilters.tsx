import { Chip } from '@/components/ui'
import { content } from '@/config/content'
import type { ActiveFilterChip, ActiveFiltersProps } from '@/types'
import { formatPrice } from '@/utils/format'

const text = content.listing

/** Removable chips for every applied filter, plus "Clear all". Renders nothing when no filters are set. */
export const ActiveFilters = ({ params, facets, onChange, onClearAll }: ActiveFiltersProps) => {
  const chips: ActiveFilterChip[] = []

  params.authors.forEach((slug) => {
    const label = facets.authors.find((author) => author.value === slug)?.label ?? slug
    chips.push({
      key: `author-${slug}`,
      label,
      remove: () => onChange({ authors: params.authors.filter((author) => author !== slug) }),
    })
  })

  if (params.minPrice !== null || params.maxPrice !== null) {
    chips.push({
      key: 'price',
      label: text.chipPrice(
        formatPrice(params.minPrice ?? facets.price.min),
        formatPrice(params.maxPrice ?? facets.price.max),
      ),
      remove: () => onChange({ minPrice: null, maxPrice: null }),
    })
  }

  if (params.minRating !== null) {
    chips.push({ key: 'rating', label: text.chipRating(params.minRating), remove: () => onChange({ minRating: null }) })
  }

  if (params.onSale) {
    chips.push({ key: 'sale', label: text.chipOnSale, remove: () => onChange({ onSale: null }) })
  }

  if (chips.length === 0) return null

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="sr-only">{text.activeFiltersLabel}:</span>
      <ul className="contents">
        {chips.map((chip) => (
          <li key={chip.key} className="min-w-0">
            <Chip label={chip.label} onRemove={chip.remove} />
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={onClearAll}
        className="h-8 px-2 text-sm font-medium text-link underline-offset-4 hover:underline"
      >
        {text.clearAll}
      </button>
    </div>
  )
}
