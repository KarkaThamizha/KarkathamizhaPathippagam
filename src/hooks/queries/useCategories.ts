import { useQuery } from '@tanstack/react-query'
import { categoryService } from '@/services/categoryService'
import { queryKeys } from './queryKeys'

export const useCategories = () =>
  useQuery({
    queryKey: queryKeys.categories.all,
    queryFn: categoryService.getAll,
    staleTime: Infinity,
  })
