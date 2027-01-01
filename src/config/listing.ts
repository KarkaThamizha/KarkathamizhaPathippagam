import type { BookSort, ListingView, SelectOption } from '@/types'

export const sortOptions: (SelectOption & { value: BookSort })[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating', label: 'Top rated' },
  { value: 'title', label: 'Title A–Z' },
]

export const perPageOptions = [12, 24, 48] as const

export const ratingOptions = [4, 3, 2] as const

export const listingDefaults = {
  sort: 'featured' as BookSort,
  page: 1,
  perPage: perPageOptions[0] as number,
  view: 'grid' as ListingView,
}

/** URL query parameter names. Keep short; they appear in shared links. */
export const listingQueryKeys = {
  query: 'q',
  sort: 'sort',
  page: 'page',
  perPage: 'perPage',
  view: 'view',
  author: 'author',
  minPrice: 'minPrice',
  maxPrice: 'maxPrice',
  rating: 'rating',
  sale: 'sale',
} as const
