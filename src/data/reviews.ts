import type { Review } from '@/types'
import { books } from './books'

// TODO(api): Mock reviews. Remove once reviewService reads from the API.

const handwritten: Review[] = [
  {
    id: 'r1',
    bookId: 'b10',
    author: 'Priya S.',
    title: 'Stayed with me for weeks',
    body: 'I finished this in two sittings. The friendship at the heart of the story feels so real, and the ending made me cry on the bus. Already recommended it to everyone at work.',
    rating: 5,
    createdAt: '2026-03-02',
  },
  {
    id: 'r2',
    bookId: 'b10',
    author: 'Karthik R.',
    title: 'Beautiful writing, slow middle',
    body: 'The first and last thirds are wonderful. The middle drags a little, but the descriptions of the kite contests are worth it.',
    rating: 4,
    createdAt: '2026-01-19',
  },
  {
    id: 'r3',
    bookId: 'b10',
    author: 'Lakshmi V.',
    title: 'A modern classic',
    body: 'Our book club spent two whole evenings on this one. Highly recommended for anyone who likes character-driven novels.',
    rating: 5,
    createdAt: '2025-11-08',
  },
]

const names = ['Anitha', 'Ravi', 'Sangeetha', 'Vijay', 'Deepa', 'Murali']
const titles = ['Loved it', 'A good read', 'Worth the price', 'Not for me', 'Lovely gift']
const bodies = [
  'Well written and nicely printed. The pages feel good to hold and the story kept me going.',
  'A pleasant read for a long weekend. Would read more from this author.',
  'Good value. Delivery was quick and the book arrived in perfect condition.',
]

/** A few generated reviews per book (none for every fourth book, so the empty state is visible too). */
const generated: Review[] = books
  .filter((book) => book.id !== 'b10')
  .flatMap((book, bookIndex) =>
    Array.from({ length: bookIndex % 4 === 3 ? 0 : (bookIndex % 3) + 1 }, (_, index) => {
      const n = bookIndex + index
      return {
        id: `g${book.id}-${index}`,
        bookId: book.id,
        author: `${names[n % names.length]} ${String.fromCharCode(65 + (n % 26))}.`,
        title: titles[n % titles.length],
        body: bodies[n % bodies.length],
        rating: Math.max(1, Math.min(5, Math.round(book.rating) - (index % 2))),
        createdAt: `2025-${String((n % 12) + 1).padStart(2, '0')}-${String((n % 27) + 1).padStart(2, '0')}`,
      }
    }),
  )

export const reviews: Review[] = [...handwritten, ...generated]
