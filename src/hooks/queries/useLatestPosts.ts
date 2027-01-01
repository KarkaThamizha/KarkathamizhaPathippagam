import { useQuery } from '@tanstack/react-query'
import { blogService } from '@/services/blogService'
import { queryKeys } from './queryKeys'

export const useLatestPosts = (limit = 3) =>
  useQuery({
    queryKey: queryKeys.blog.latest(limit),
    queryFn: () => blogService.getLatest(limit),
  })
