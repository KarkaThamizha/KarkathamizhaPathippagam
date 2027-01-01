import { categories } from '@/data/categories'
import type { Category } from '@/types'
import { mockResponse } from './mockDelay'

// TODO(api): Replace with an HTTP call, e.g. GET /categories.
export const categoryService = {
  getAll: (): Promise<Category[]> => mockResponse(categories),
}
