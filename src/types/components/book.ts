import type { ReactNode } from 'react'
import type { Book } from '../book'

export type BookCardVariant = 'vertical' | 'horizontal'

export interface BookCardProps {
  book: Book
  variant?: BookCardVariant
  /** Heading level for the title, so cards fit the page outline. */
  headingLevel?: 'h2' | 'h3'
  className?: string
}

export interface BookCoverProps {
  book: Pick<Book, 'title' | 'authorName' | 'coverUrl'>
  className?: string
  /** Decorative covers (next to a visible title link) should use an empty alt. */
  decorative?: boolean
}

export interface BookCarouselProps {
  label: string
  books: Book[]
  heading?: ReactNode
  itemClassName?: string
}

export interface BookMiniListProps {
  books: Book[]
  className?: string
}
