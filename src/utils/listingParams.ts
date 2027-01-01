import { listingDefaults, listingQueryKeys as keys, perPageOptions, sortOptions } from '@/config/listing'
import type { BookSearchParams, BookSort, ListingState, ListingUpdate, ListingView } from '@/types'

const isSort = (value: string | null): value is BookSort => sortOptions.some((option) => option.value === value)

const isView = (value: string | null): value is ListingView => value === 'grid' || value === 'list'

const toNumber = (value: string | null): number | null => {
  if (value === null || value.trim() === '') return null
  const number = Number(value)
  return Number.isFinite(number) && number >= 0 ? number : null
}

const toPositiveInt = (value: string | null, fallback: number) => {
  const number = toNumber(value)
  return number !== null && Number.isInteger(number) && number >= 1 ? number : fallback
}

/** Reads the listing state from the URL. Invalid values fall back to defaults. */
export const parseListingState = (search: URLSearchParams, category: string): ListingState => {
  const perPage = toNumber(search.get(keys.perPage))
  const rating = toNumber(search.get(keys.rating))
  const sort = search.get(keys.sort)
  const view = search.get(keys.view)

  const params: BookSearchParams = {
    query: (search.get(keys.query) ?? '').trim(),
    category,
    authors: search.getAll(keys.author).filter(Boolean),
    minPrice: toNumber(search.get(keys.minPrice)),
    maxPrice: toNumber(search.get(keys.maxPrice)),
    minRating: rating !== null && rating >= 1 && rating <= 5 ? rating : null,
    onSale: search.get(keys.sale) === '1',
    sort: isSort(sort) ? sort : listingDefaults.sort,
    page: toPositiveInt(search.get(keys.page), listingDefaults.page),
    perPage: perPageOptions.some((option) => option === perPage) ? (perPage as number) : listingDefaults.perPage,
  }

  return { params, view: isView(view) ? view : listingDefaults.view }
}

const setOrDelete = (search: URLSearchParams, key: string, value: string | null) => {
  if (value === null || value === '') search.delete(key)
  else search.set(key, value)
}

/**
 * Applies an update to the URL search params and returns new params.
 * Defaults are left out of the URL. Any change other than `page` or `view` resets to page 1.
 */
export const applyListingUpdate = (current: URLSearchParams, update: ListingUpdate): URLSearchParams => {
  const next = new URLSearchParams(current)

  if ('query' in update) setOrDelete(next, keys.query, update.query?.trim() || null)
  if ('sort' in update) setOrDelete(next, keys.sort, update.sort && update.sort !== listingDefaults.sort ? update.sort : null)
  if ('perPage' in update)
    setOrDelete(
      next,
      keys.perPage,
      update.perPage && update.perPage !== listingDefaults.perPage ? String(update.perPage) : null,
    )
  if ('view' in update) setOrDelete(next, keys.view, update.view && update.view !== listingDefaults.view ? update.view : null)
  if ('minPrice' in update) setOrDelete(next, keys.minPrice, update.minPrice != null ? String(update.minPrice) : null)
  if ('maxPrice' in update) setOrDelete(next, keys.maxPrice, update.maxPrice != null ? String(update.maxPrice) : null)
  if ('minRating' in update) setOrDelete(next, keys.rating, update.minRating != null ? String(update.minRating) : null)
  if ('onSale' in update) setOrDelete(next, keys.sale, update.onSale ? '1' : null)
  if ('authors' in update) {
    next.delete(keys.author)
    update.authors?.forEach((author) => next.append(keys.author, author))
  }

  const changesResults = Object.keys(update).some((key) => key !== 'page' && key !== 'view')
  if ('page' in update) {
    setOrDelete(next, keys.page, update.page && update.page > 1 ? String(update.page) : null)
  } else if (changesResults) {
    next.delete(keys.page)
  }

  return next
}

/** Number of filters the user has applied (not counting sort, paging, view or category). */
export const countActiveFilters = (params: BookSearchParams) =>
  params.authors.length +
  (params.minPrice !== null || params.maxPrice !== null ? 1 : 0) +
  (params.minRating !== null ? 1 : 0) +
  (params.onSale ? 1 : 0)

/** Search params with every filter removed, keeping query, sort, page size and view. */
export const clearFilters = (current: URLSearchParams) =>
  applyListingUpdate(current, { authors: null, minPrice: null, maxPrice: null, minRating: null, onSale: null })
