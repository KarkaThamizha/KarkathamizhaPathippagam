import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { bookService } from '@/services/bookService'
import type { BookSearchParams } from '@/types'
import { queryKeys } from './queryKeys'

/** Keeps showing the previous results while a new filter/sort/page loads, so the list doesn't flash. */
export const useBookSearch = (params: BookSearchParams) =>
  useQuery({
    queryKey: queryKeys.books.search(params),
    queryFn: () => bookService.search(params),
    placeholderData: keepPreviousData,
  })
