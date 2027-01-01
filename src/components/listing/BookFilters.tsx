import { useId } from 'react'
import { Checkbox, Radio } from '@/components/ui'
import { content } from '@/config/content'
import { ratingOptions } from '@/config/listing'
import type { BookFiltersProps } from '@/types'
import { CategoryFilter } from './CategoryFilter'
import { FilterGroup } from './FilterGroup'
import { PriceFilter } from './PriceFilter'

const text = content.listing

/** All listing filters. Used in the desktop sidebar and inside the mobile filters drawer. */
export const BookFilters = ({ params, facets, onChange, categorySearch }: BookFiltersProps) => {
  const ratingName = useId()

  const toggleAuthor = (slug: string, checked: boolean) => {
    const authors = checked ? [...params.authors, slug] : params.authors.filter((author) => author !== slug)
    onChange({ authors })
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="border-b border-border pb-5">
        <CategoryFilter facets={facets.categories} activeCategory={params.category} search={categorySearch} />
      </div>

      {facets.authors.length > 0 && (
        <FilterGroup legend={text.authorLegend}>
          {facets.authors.map((author) => (
            <Checkbox
              key={author.value}
              label={author.label}
              hint={author.count}
              checked={params.authors.includes(author.value)}
              onChange={(event) => toggleAuthor(author.value, event.target.checked)}
            />
          ))}
        </FilterGroup>
      )}

      <FilterGroup legend={text.priceLegend}>
        <PriceFilter
          key={`${params.minPrice}-${params.maxPrice}-${facets.price.min}-${facets.price.max}`}
          bounds={facets.price}
          minPrice={params.minPrice}
          maxPrice={params.maxPrice}
          onCommit={(minPrice, maxPrice) => {
            if (minPrice !== params.minPrice || maxPrice !== params.maxPrice) onChange({ minPrice, maxPrice })
          }}
        />
      </FilterGroup>

      <FilterGroup legend={text.ratingLegend}>
        <Radio
          name={ratingName}
          label={text.anyRating}
          checked={params.minRating === null}
          onChange={() => onChange({ minRating: null })}
        />
        {ratingOptions.map((stars) => (
          <Radio
            key={stars}
            name={ratingName}
            label={text.ratingOption(stars)}
            checked={params.minRating === stars}
            onChange={() => onChange({ minRating: stars })}
          />
        ))}
      </FilterGroup>

      <FilterGroup legend={text.availabilityLegend}>
        <Checkbox
          label={text.onSaleOnly}
          checked={params.onSale}
          onChange={(event) => onChange({ onSale: event.target.checked })}
        />
      </FilterGroup>
    </div>
  )
}
