import { Link } from 'react-router'
import { BookCover } from '@/components/book'
import { ButtonLink, Price, Rating } from '@/components/ui'
import { content } from '@/config/content'
import { toBook } from '@/routes/paths'
import type { HeroSlideProps } from '@/types'

/** One highlighted book in the home hero (replaces the old page-flip "book" widget). */
export const HeroSlide = ({ book }: HeroSlideProps) => (
  <article className="grid h-full grid-cols-[minmax(0,7rem)_1fr] items-center gap-4 rounded-card border border-border bg-surface p-4 shadow-card sm:grid-cols-[minmax(0,10rem)_1fr] sm:gap-6 sm:p-6">
    <BookCover book={book} />
    <div className="flex min-w-0 flex-col gap-2">
      <h2 className="line-clamp-3 text-lg leading-snug font-semibold break-words sm:text-2xl">
        <Link to={toBook(book.slug)} className="hover:text-link">
          {book.title}
        </Link>
      </h2>
      <p className="truncate text-sm text-muted-foreground">
        {content.book.by} {book.authorName}
      </p>
      <Rating value={book.rating} size="md" />
      <p className="hidden text-sm text-muted-foreground sm:line-clamp-3">{book.description}</p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <Price amount={book.price} originalAmount={book.originalPrice} size="lg" />
        <ButtonLink to={toBook(book.slug)} variant="accent" size="sm">
          {content.book.shopNow}
          <span className="sr-only">: {book.title}</span>
        </ButtonLink>
      </div>
    </div>
  </article>
)
