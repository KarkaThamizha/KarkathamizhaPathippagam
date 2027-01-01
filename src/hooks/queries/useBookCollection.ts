import { useQuery } from '@tanstack/react-query'
import { bookService } from '@/services/bookService'
import type { BookCollection } from '@/types'
import { queryKeys } from './queryKeys'

export const useBookCollection = (collection: BookCollection) =>
  useQuery({
    queryKey: queryKeys.books.collection(collection),
    queryFn: () => bookService.getCollection(collection),
  })
