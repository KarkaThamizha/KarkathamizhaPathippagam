import { useQuery } from '@tanstack/react-query'
import { authorService } from '@/services/authorService'
import { queryKeys } from './queryKeys'

export const useFeaturedAuthor = () =>
  useQuery({
    queryKey: queryKeys.authors.featured,
    queryFn: authorService.getFeatured,
  })
