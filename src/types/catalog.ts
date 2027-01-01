import type { Book } from './book'

export interface Category {
  slug: string
  name: string
  description: string
}

export type BookSort = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating' | 'title'

export type ListingView = 'grid' | 'list'

/** Everything that decides which books a listing shows. Mirrors the future API query. */
export interface BookSearchParams {
  /** Free-text search over title, author and description. */
  query: string
  /** Category slug from the route; empty for all books. */
  category: string
  /** Author slugs; a book matches if it is by any of them. */
  authors: string[]
  minPrice: number | null
  maxPrice: number | null
  /** Minimum average rating, e.g. 4 for "4 stars & up". */
  minRating: number | null
  onSale: boolean
  sort: BookSort
  page: number
  perPage: number
}

export interface FacetOption {
  value: string
  label: string
  count: number
}

export interface PriceBounds {
  min: number
  max: number
}

export interface BookSearchFacets {
  categories: FacetOption[]
  authors: FacetOption[]
  /** Cheapest and most expensive book in the current query + category, for the price slider. */
  price: PriceBounds
}

export interface BookSearchResult {
  items: Book[]
  total: number
  page: number
  perPage: number
  totalPages: number
  facets: BookSearchFacets
}

/** Listing state read from the URL: search params plus presentation-only settings. */
export interface ListingState {
  params: BookSearchParams
  view: ListingView
}

/**
 * Partial update to the listing URL state. `null` clears a value back to its default.
 * Category is part of the path, so it changes through links, not updates.
 */
export type ListingUpdate = Partial<{
  [K in Exclude<keyof BookSearchParams, 'category'>]: BookSearchParams[K] | null
}> & { view?: ListingView }
