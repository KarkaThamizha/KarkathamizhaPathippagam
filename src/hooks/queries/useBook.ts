import { useQuery } from '@tanstack/react-query'
import { bookService } from '@/services/bookService'
import { queryKeys } from './queryKeys'

export const useBook = (slug: string) =>
  useQuery({
    queryKey: queryKeys.books.detail(slug),
    queryFn: () => bookService.getBySlug(slug),
  })
