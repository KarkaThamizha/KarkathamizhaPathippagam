import { authors } from '@/data/authors'
import { books } from '@/data/books'
import type { FeaturedAuthor } from '@/types'
import { mockResponse } from './mockDelay'

// TODO(api): Replace with an HTTP call, e.g. GET /authors/featured.
const FEATURED_AUTHOR_ID = 'a1'
const HIGHLIGHT_BOOK_ID = 'b10'

export const authorService = {
  getFeatured: (): Promise<FeaturedAuthor> => {
    const author = authors.find((a) => a.id === FEATURED_AUTHOR_ID)
    const highlight = books.find((b) => b.id === HIGHLIGHT_BOOK_ID)
    if (!author || !highlight) {
      return Promise.reject(new Error('Featured author not found'))
    }
    const authorBooks = books.filter((b) => b.authorId === author.id && b.id !== highlight.id)
    return mockResponse({ author, books: authorBooks, highlight })
  },
}
