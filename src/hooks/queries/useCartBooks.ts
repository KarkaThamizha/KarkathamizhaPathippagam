import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { bookService } from '@/services/bookService'
import { queryKeys } from './queryKeys'

/** Current data (price, stock) for the books in the cart. */
export const useCartBooks = (bookIds: string[]) =>
  useQuery({
    queryKey: queryKeys.books.byIds(bookIds),
    queryFn: () => bookService.getByIds(bookIds),
    placeholderData: keepPreviousData,
  })
