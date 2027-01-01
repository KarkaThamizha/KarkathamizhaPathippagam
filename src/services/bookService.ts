import { authors } from '@/data/authors'
import { books } from '@/data/books'
import { categories } from '@/data/categories'
import type { Book, BookCollection, BookSearchParams, BookSearchResult, BookSort, FacetOption } from '@/types'
import { mockResponse } from './mockDelay'

/* Mock search. TODO(api): Replace with GET /books?…; the API should return the same BookSearchResult shape. */

type Filter = (book: Book) => boolean

const matchesQuery = (query: string): Filter => {
  const needle = query.toLowerCase()
  return (book) =>
    !needle ||
    book.title.toLowerCase().includes(needle) ||
    book.authorName.toLowerCase().includes(needle) ||
    book.description.toLowerCase().includes(needle)
}

const isOnSale = (book: Book) => book.originalPrice !== undefined && book.originalPrice > book.price

const comparators: Record<BookSort, ((a: Book, b: Book) => number) | null> = {
  featured: null, // keep catalogue order
  newest: (a, b) => b.publishedAt.localeCompare(a.publishedAt),
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
  title: (a, b) => a.title.localeCompare(b.title),
}

/** Counts per value, labelled and sorted by label. */
const countFacet = (list: Book[], getValue: (book: Book) => string, getLabel: (value: string) => string) => {
  const counts = new Map<string, number>()
  list.forEach((book) => counts.set(getValue(book), (counts.get(getValue(book)) ?? 0) + 1))
  return [...counts.entries()]
    .map<FacetOption>(([value, count]) => ({ value, label: getLabel(value), count }))
    .sort((a, b) => a.label.localeCompare(b.label))
}

export const searchBooks = (params: BookSearchParams): BookSearchResult => {
  const filters = {
    query: matchesQuery(params.query),
    category: (book: Book) => !params.category || book.category === params.category,
    authors: (book: Book) => params.authors.length === 0 || params.authors.includes(book.authorSlug),
    price: (book: Book) =>
      (params.minPrice === null || book.price >= params.minPrice) &&
      (params.maxPrice === null || book.price <= params.maxPrice),
    rating: (book: Book) => params.minRating === null || book.rating >= params.minRating,
    sale: (book: Book) => !params.onSale || isOnSale(book),
  } satisfies Record<string, Filter>

  type FilterKey = keyof typeof filters
  const allKeys = Object.keys(filters) as FilterKey[]

  // Each facet is counted with every filter except its own, so options never count down to zero
  // just because they are not selected yet.
  const matchExcept = (...excluded: FilterKey[]) =>
    books.filter((book) => allKeys.every((key) => excluded.includes(key) || filters[key](book)))

  const matching = matchExcept()
  const comparator = comparators[params.sort]
  const sorted = comparator ? [...matching].sort(comparator) : matching

  const total = sorted.length
  const totalPages = Math.max(1, Math.ceil(total / params.perPage))
  const page = Math.min(params.page, totalPages)
  const start = (page - 1) * params.perPage

  // Price bounds only depend on the query and category, so the slider range stays stable while filtering.
  const priceScope = books.filter((book) => filters.query(book) && filters.category(book))
  const prices = priceScope.map((book) => book.price)

  return {
    items: sorted.slice(start, start + params.perPage),
    total,
    page,
    perPage: params.perPage,
    totalPages,
    facets: {
      categories: countFacet(
        matchExcept('category'),
        (book) => book.category,
        (slug) => categories.find((c) => c.slug === slug)?.name ?? slug,
      ),
      authors: countFacet(
        matchExcept('authors'),
        (book) => book.authorSlug,
        (slug) => authors.find((a) => a.slug === slug)?.name ?? slug,
      ),
      price: {
        min: prices.length ? Math.floor(Math.min(...prices)) : 0,
        max: prices.length ? Math.ceil(Math.max(...prices)) : 0,
      },
    },
  }
}

// TODO(api): Replace mock lookups with HTTP calls, keeping the same signatures.
export const bookService = {
  getCollection: (collection: BookCollection): Promise<Book[]> =>
    mockResponse(books.filter((book) => book.collections?.includes(collection))),

  getByAuthor: (authorId: string): Promise<Book[]> =>
    mockResponse(books.filter((book) => book.authorId === authorId)),

  search: (params: BookSearchParams): Promise<BookSearchResult> => mockResponse(searchBooks(params)),

  /** Books for the given ids, in the same order. Unknown ids are skipped. */
  getByIds: (ids: string[]): Promise<Book[]> =>
    mockResponse(ids.map((id) => books.find((book) => book.id === id)).filter((book) => book !== undefined)),

  /** Resolves to null when no book has this slug (the page shows 404). */
  getBySlug: (slug: string): Promise<Book | null> =>
    mockResponse(books.find((book) => book.slug === slug) ?? null),

  /** Books from the same category first, then by the same author, excluding the book itself. */
  getRelated: (book: Book, limit = 8): Promise<Book[]> => {
    const others = books.filter((other) => other.id !== book.id)
    const sameCategory = others.filter((other) => other.category === book.category)
    const sameAuthor = others.filter((other) => other.authorId === book.authorId && other.category !== book.category)
    return mockResponse([...sameCategory, ...sameAuthor].slice(0, limit))
  },
}
