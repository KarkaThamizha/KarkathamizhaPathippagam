import { Link } from 'react-router'
import { BookCover } from '@/components/book'
import { SocialLinks } from '@/components/layout/SocialLinks'
import { AddToCartButton } from '@/components/cart/AddToCartButton'
import { ImageWithFallback, Price } from '@/components/ui'
import { toAuthor, toBook } from '@/routes/paths'
import type { FeaturedAuthorCardProps } from '@/types'

export const FeaturedAuthorCard = ({ featured }: FeaturedAuthorCardProps) => {
  const { author, books, highlight } = featured
  const initials = author.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)

  return (
    <div className="grid gap-6 rounded-card border border-border bg-surface p-4 sm:p-6 md:grid-cols-[1fr_auto]">
      <div className="flex min-w-0 flex-col gap-4 sm:flex-row">
        <ImageWithFallback
          src={author.photoUrl}
          alt={author.name}
          className="size-24 shrink-0 rounded-pill object-cover"
          fallback={
            <span
              aria-hidden="true"
              className="grid size-24 shrink-0 place-items-center rounded-pill bg-secondary font-heading text-2xl font-semibold text-secondary-foreground"
            >
              {initials}
            </span>
          }
        />
        <div className="flex min-w-0 flex-col gap-3">
          <h3 className="text-xl font-semibold">
            <Link to={toAuthor(author.slug)} className="hover:text-link">
              {author.name}
            </Link>
          </h3>
          {author.bio && <p className="text-sm text-muted-foreground">{author.bio}</p>}
          {author.socialLinks.length > 0 && (
            <SocialLinks links={author.socialLinks} size="sm" className="text-muted-foreground" />
          )}
          {books.length > 0 && (
            <ul className="flex flex-wrap gap-3" aria-label={`More books by ${author.name}`}>
              {books.map((book) => (
                <li key={book.id} className="w-14">
                  <Link to={toBook(book.slug)} aria-label={book.title} className="block rounded-control">
                    <BookCover book={book} decorative />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="flex gap-4 rounded-card bg-surface-muted p-4 md:w-72">
        <BookCover book={highlight} decorative className="w-20 shrink-0" />
        <div className="flex min-w-0 flex-col gap-2">
          <h4 className="line-clamp-2 font-semibold break-words">
            <Link to={toBook(highlight.slug)} className="hover:text-link">
              {highlight.title}
            </Link>
          </h4>
          <p className="line-clamp-3 text-sm text-muted-foreground">{highlight.description}</p>
          <Price amount={highlight.price} originalAmount={highlight.originalPrice} size="sm" />
          <AddToCartButton book={highlight} className="self-start" />
        </div>
      </div>
    </div>
  )
}
