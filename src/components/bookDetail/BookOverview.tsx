import { Link } from 'react-router'
import { Badge, Price, Rating } from '@/components/ui'
import { bookBadgeStyles } from '@/components/book/bookBadges'
import { content } from '@/config/content'
import { toAuthor } from '@/routes/paths'
import type { BookOverviewProps } from '@/types'
import { formatPrice } from '@/utils/format'
import { BookCoverZoom } from './BookCoverZoom'
import { BookPurchasePanel } from './BookPurchasePanel'
import { StockStatus } from './StockStatus'

const text = content.bookDetail

/** Top of the detail page: cover, title (the page's h1), author, rating, price, stock and actions. */
export const BookOverview = ({ book, reviewCount }: BookOverviewProps) => {
  const saving = book.originalPrice && book.originalPrice > book.price ? book.originalPrice - book.price : 0

  return (
    <div className="grid gap-6 sm:grid-cols-[minmax(0,14rem)_1fr] md:gap-10 lg:grid-cols-[minmax(0,18rem)_1fr]">
      <div className="mx-auto w-full max-w-60 sm:max-w-none">
        <BookCoverZoom book={book} />
      </div>

      <div className="flex min-w-0 flex-col gap-4">
        <div className="flex flex-col gap-2">
          {book.badges && book.badges.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {book.badges.map((badge) => (
                <li key={badge}>
                  <Badge variant={bookBadgeStyles[badge].variant}>{bookBadgeStyles[badge].label}</Badge>
                </li>
              ))}
            </ul>
          )}
          <h1 className="text-2xl leading-tight font-bold break-words sm:text-3xl lg:text-4xl">{book.title}</h1>
          <p className="text-muted-foreground">
            {text.by}{' '}
            <Link to={toAuthor(book.authorSlug)} className="font-medium text-link hover:underline">
              {book.authorName}
            </Link>
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Rating value={book.rating} size="md" />
            {reviewCount !== undefined && (
              <a href="#reviews" className="text-sm text-link hover:underline">
                {reviewCount > 0 ? text.reviewCount(reviewCount) : text.noReviewsYet}
              </a>
            )}
          </div>
        </div>

        <p className="max-w-prose text-muted-foreground">{book.description}</p>

        <div className="flex flex-col gap-1 border-y border-border py-4">
          <Price amount={book.price} originalAmount={book.originalPrice} size="lg" className="text-2xl" />
          {saving > 0 && <p className="text-sm font-medium text-success">{text.youSave(formatPrice(saving))}</p>}
          <StockStatus stock={book.stock} />
        </div>

        <BookPurchasePanel book={book} />
      </div>
    </div>
  )
}
