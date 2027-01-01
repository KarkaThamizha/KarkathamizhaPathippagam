import { useQuery } from '@tanstack/react-query'
import { bookService } from '@/services/bookService'
import type { Book } from '@/types'
import { queryKeys } from './queryKeys'

export const useRelatedBooks = (book: Book) =>
  useQuery({
    queryKey: queryKeys.books.related(book.id),
    queryFn: () => bookService.getRelated(book),
  })
