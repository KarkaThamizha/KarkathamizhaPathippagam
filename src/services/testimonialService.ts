import { testimonials } from '@/data/testimonials'
import type { Testimonial } from '@/types'
import { mockResponse } from './mockDelay'

// TODO(api): Replace with an HTTP call.
export const testimonialService = {
  getAll: (): Promise<Testimonial[]> => mockResponse(testimonials),
}
