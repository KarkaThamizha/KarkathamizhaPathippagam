import { Link } from 'react-router'
import { AddToCartButton } from '@/components/cart/AddToCartButton'
import { Badge, Price, Rating } from '@/components/ui'
import { content } from '@/config/content'
import { toBook } from '@/routes/paths'
import type { BookCardProps } from '@/types'
import { cn } from '@/utils/cn'
import { bookBadgeStyles } from './bookBadges'
import { BookCover } from './BookCover'

/**
 * A book in a grid, carousel or list. The title link covers the whole card (stretched link),
 * so the card is one tab stop plus the Add to cart button.
 */
export const BookCard = ({ book, variant = 'vertical', headingLevel: Heading = 'h3', className }: BookCardProps) => {
  const horizontal = variant === 'horizontal'
  const badge = book.badges?.[0]

  return (
    <article
      className={cn(
        'group relative flex h-full gap-4 rounded-card border border-border bg-surface p-3 transition-shadow hover:shadow-elevated',
        horizontal ? 'flex-row' : 'flex-col',
        className,
      )}
    >
      <div className={cn('relative', horizontal ? 'w-24 shrink-0 sm:w-28' : 'w-full')}>
        <BookCover book={book} decorative />
        {badge && (
          <Badge variant={bookBadgeStyles[badge].variant} className="absolute top-2 right-2">
            {bookBadgeStyles[badge].label}
          </Badge>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <Heading className="line-clamp-2 font-heading text-base leading-snug font-semibold break-words">
          <Link to={toBook(book.slug)} className="after:absolute after:inset-0 after:rounded-card hover:text-link">
            {book.title}
          </Link>
        </Heading>
        <p className="truncate text-sm text-muted-foreground">
          {content.book.by} {book.authorName}
        </p>
        {horizontal && <p className="line-clamp-2 text-sm text-muted-foreground">{book.description}</p>}
        <Rating value={book.rating} />
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
          <Price amount={book.price} originalAmount={book.originalPrice} />
          <AddToCartButton book={book} className="relative z-10" />
        </div>
      </div>
    </article>
  )
}
