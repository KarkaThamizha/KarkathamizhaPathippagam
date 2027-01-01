import { Link } from 'react-router'
import { Price, Rating } from '@/components/ui'
import { content } from '@/config/content'
import { toBook } from '@/routes/paths'
import type { BookMiniListProps } from '@/types'
import { cn } from '@/utils/cn'
import { BookCover } from './BookCover'

/** Compact ranked list (cover thumbnail, title, author, price) for sidebars. */
export const BookMiniList = ({ books, className }: BookMiniListProps) => (
  <ol className={cn('flex flex-col divide-y divide-border', className)}>
    {books.map((book) => (
      <li key={book.id} className="relative flex gap-3 py-3 first:pt-0 last:pb-0">
        <BookCover book={book} decorative className="w-14 shrink-0" />
        <div className="flex min-w-0 flex-col gap-1">
          <h3 className="line-clamp-2 text-sm leading-snug font-semibold break-words">
            <Link to={toBook(book.slug)} className="after:absolute after:inset-0 hover:text-link">
              {book.title}
            </Link>
          </h3>
          <p className="truncate text-xs text-muted-foreground">
            {content.book.by} {book.authorName}
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Price amount={book.price} originalAmount={book.originalPrice} size="sm" />
            <Rating value={book.rating} />
          </div>
        </div>
      </li>
    ))}
  </ol>
)
