import { useCallback, useMemo } from 'react'
import { useParams, useSearchParams } from 'react-router'
import { listingQueryKeys } from '@/config/listing'
import type { ListingUpdate } from '@/types'
import { applyListingUpdate, clearFilters, parseListingState } from '@/utils/listingParams'

/** Listing state (filters, sort, page, view) stored in the URL, plus helpers to change it. */
export const useListingState = () => {
  const { category = '' } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()

  const state = useMemo(() => parseListingState(searchParams, category), [searchParams, category])

  const update = useCallback(
    (change: ListingUpdate) => {
      // Paging and view changes are navigation; filter changes replace the entry so Back leaves the page.
      const replace = !('page' in change)
      setSearchParams((current) => applyListingUpdate(current, change), { replace, preventScrollReset: true })
    },
    [setSearchParams],
  )

  const clearAll = useCallback(() => {
    setSearchParams((current) => clearFilters(current), { replace: true })
  }, [setSearchParams])

  /** Query string for a given page, used by pagination links. */
  const pageSearch = useCallback(
    (page: number) => {
      const next = applyListingUpdate(searchParams, { page }).toString()
      return next ? `?${next}` : ''
    },
    [searchParams],
  )

  /** Current query string without the page, for category links that should keep other settings. */
  const searchWithoutPage = useMemo(() => {
    const next = new URLSearchParams(searchParams)
    next.delete(listingQueryKeys.page)
    const value = next.toString()
    return value ? `?${value}` : ''
  }, [searchParams])

  return { ...state, update, clearAll, pageSearch, searchWithoutPage }
}
