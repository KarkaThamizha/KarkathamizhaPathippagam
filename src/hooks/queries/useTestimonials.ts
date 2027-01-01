import { useQuery } from '@tanstack/react-query'
import { testimonialService } from '@/services/testimonialService'
import { queryKeys } from './queryKeys'

export const useTestimonials = () =>
  useQuery({
    queryKey: queryKeys.testimonials.all,
    queryFn: testimonialService.getAll,
  })
