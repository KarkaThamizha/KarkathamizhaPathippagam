import { LuCircleAlert, LuTrash2 } from 'react-icons/lu'
import { Link } from 'react-router'
import { BookCover } from '@/components/book'
import { IconButton, Price, QuantityInput } from '@/components/ui'
import { content } from '@/config/content'
import { useCart } from '@/hooks/useCart'
import { useToast } from '@/hooks/useToast'
import { toBook } from '@/routes/paths'
import type { CartItemRowProps } from '@/types'
import { cn } from '@/utils/cn'
import { maxQuantityFor } from '@/utils/cart'
import { formatPrice } from '@/utils/format'

const text = content.cart

/** One cart line: cover, title/author, unit price, quantity, line total and remove (with Undo). */
export const CartItemRow = ({ line }: CartItemRowProps) => {
  const { setQuantity, removeItem, restoreLine } = useCart()
  const toast = useToast()
  const { book } = line
  const max = maxQuantityFor(book)
  const outOfStock = line.issue === 'out-of-stock'

  const handleRemove = () => {
    const removed = removeItem(book.id)
    if (!removed) return
    toast.show({ message: text.removed(book.title), action: { label: text.undo, onClick: () => restoreLine(removed) } })
  }

  return (
    <article className={cn('grid grid-cols-[4.5rem_1fr] gap-4 sm:grid-cols-[5.5rem_1fr]', outOfStock && 'opacity-90')}>
      <Link to={toBook(book.slug)} tabIndex={-1} aria-hidden="true">
        <BookCover book={book} decorative />
      </Link>

      <div className="flex min-w-0 flex-col gap-3">
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <h2 className="leading-snug font-semibold break-words">
              <Link to={toBook(book.slug)} className="hover:text-link">
                {book.title}
              </Link>
            </h2>
            <p className="truncate text-sm text-muted-foreground">
              {content.book.by} {book.authorName}
            </p>
          </div>
          <IconButton
            icon={LuTrash2}
            label={text.remove(book.title)}
            size="sm"
            onClick={handleRemove}
            className="-mt-1 -mr-2 text-muted-foreground hover:text-danger"
          />
        </div>

        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">{text.unitPrice}</span>
            <Price amount={book.price} originalAmount={book.originalPrice} size="sm" />
          </div>
          {!outOfStock && (
            <QuantityInput
              label={text.quantityLabel(book.title)}
              value={line.purchasableQuantity}
              onChange={(quantity) => setQuantity(book.id, quantity)}
              max={max}
              decreaseLabel={text.decrease(book.title)}
              increaseLabel={text.increase(book.title)}
              className="[&>label]:sr-only"
            />
          )}
          <div className="flex flex-col items-end gap-1">
            <span className="text-xs text-muted-foreground">{text.lineTotal}</span>
            <span className="font-semibold">{formatPrice(line.lineTotal)}</span>
          </div>
        </div>

        {line.issue !== 'none' && (
          <p className="flex items-start gap-2 text-sm text-danger">
            <LuCircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            {outOfStock ? text.outOfStockNote : text.reducedNote(line.purchasableQuantity)}
          </p>
        )}
      </div>
    </article>
  )
}
