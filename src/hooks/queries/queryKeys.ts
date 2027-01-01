import type { BookCollection, BookSearchParams } from '@/types'

/** Central query keys so invalidation stays consistent. */
export const queryKeys = {
  books: {
    all: ['books'] as const,
    collection: (collection: BookCollection) => ['books', 'collection', collection] as const,
    search: (params: BookSearchParams) => ['books', 'search', params] as const,
    detail: (slug: string) => ['books', 'detail', slug] as const,
    related: (bookId: string) => ['books', 'related', bookId] as const,
    // Sorted so the same set of books shares a cache entry regardless of cart order.
    byIds: (ids: string[]) => ['books', 'by-ids', [...ids].sort()] as const,
  },
  coupons: {
    byCode: (code: string) => ['coupons', code.trim().toUpperCase()] as const,
  },
  orders: {
    detail: (orderId: string) => ['orders', orderId] as const,
  },
  shipping: {
    estimate: (pincode: string) => ['shipping', pincode] as const,
  },
  reviews: {
    forBook: (bookId: string) => ['reviews', bookId] as const,
  },
  categories: {
    all: ['categories'] as const,
  },
  authors: {
    featured: ['authors', 'featured'] as const,
  },
  blog: {
    latest: (limit: number) => ['blog', 'latest', limit] as const,
  },
  testimonials: {
    all: ['testimonials'] as const,
  },
}
