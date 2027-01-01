import { useEffect, useRef } from 'react'
import { recordSearch } from '@/services/searchLogService'

/** Records a search once, when its result is there. Filters, sorting and paging are still the same search. */
export const useRecordSearch = (query: string, resultCount: number | undefined): void => {
  const recorded = useRef('')

  useEffect(() => {
    if (resultCount === undefined || recorded.current === query) return
    recorded.current = query
    if (query) void recordSearch(query, resultCount)
  }, [query, resultCount])
}
