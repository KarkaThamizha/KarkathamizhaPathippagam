import type { ReactNode } from 'react'
import type { Book } from '../book'
import type { BookSearchFacets, BookSearchParams, ListingUpdate, ListingView, PriceBounds } from '../catalog'

export interface BookResultsProps {
  books: Book[]
  view: ListingView
}

export interface ListingToolbarProps {
  params: BookSearchParams
  view: ListingView
  total: number
  onChange: (update: ListingUpdate) => void
  /** Opens the filters drawer on small screens. */
  onOpenFilters: () => void
  activeFilterCount: number
}

export interface BookFiltersProps {
  params: BookSearchParams
  facets: BookSearchFacets
  onChange: (update: ListingUpdate) => void
  /** Query string carried over to category links (current settings without the page). */
  categorySearch: string
}

export interface FilterGroupProps {
  legend: string
  children: ReactNode
}

export interface CategoryFilterProps {
  facets: BookSearchFacets['categories']
  activeCategory: string
  search: string
}

export interface PriceFilterProps {
  bounds: PriceBounds
  minPrice: number | null
  maxPrice: number | null
  onCommit: (min: number | null, max: number | null) => void
}

export interface ActiveFilterChip {
  key: string
  label: string
  remove: () => void
}

export interface ActiveFiltersProps {
  params: BookSearchParams
  facets: BookSearchFacets
  onChange: (update: ListingUpdate) => void
  onClearAll: () => void
}
