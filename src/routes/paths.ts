import { generatePath } from 'react-router'
import { listingQueryKeys } from '@/config/listing'

/** Every URL in the app. Never hard-code a path in a component; use these. */
export const paths = {
  home: '/',
  books: '/books',
  category: '/books/category/:category',
  book: '/books/:slug',
  search: '/search',
  cart: '/cart',
  checkout: '/checkout',
  account: '/account',
  login: '/login',
  register: '/register',
  loginCallback: '/auth/callback',
  orderTracking: '/orders/track',
  order: '/orders/:orderId',
  blog: '/blog',
  blogPost: '/blog/:slug',
  author: '/authors/:slug',
  about: '/about',
  contact: '/contact',
} as const

export const toBook = (slug: string) => generatePath(paths.book, { slug })
export const toCategory = (category: string) => generatePath(paths.category, { category })
export const toBlogPost = (slug: string) => generatePath(paths.blogPost, { slug })
export const toAuthor = (slug: string) => generatePath(paths.author, { slug })
export const toOrder = (orderId: string) => generatePath(paths.order, { orderId })
export const toSearch = (query: string) =>
  `${paths.search}?${new URLSearchParams({ [listingQueryKeys.query]: query })}`
/** All books, filtered to items on sale. */
export const toOffers = () => `${paths.books}?${new URLSearchParams({ [listingQueryKeys.sale]: '1' })}`
