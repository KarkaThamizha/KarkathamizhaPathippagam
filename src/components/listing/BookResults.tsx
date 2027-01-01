import { BookCard } from '@/components/book'
import type { BookResultsProps } from '@/types'

/** Books in a grid (cards) or list (horizontal cards with description). */
export const BookResults = ({ books, view }: BookResultsProps) =>
  view === 'list' ? (
    <ul className="flex flex-col gap-4">
      {books.map((book) => (
        <li key={book.id}>
          <BookCard book={book} variant="horizontal" headingLevel="h2" />
        </li>
      ))}
    </ul>
  ) : (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
      {books.map((book) => (
        <li key={book.id}>
          <BookCard book={book} headingLevel="h2" />
        </li>
      ))}
    </ul>
  )
