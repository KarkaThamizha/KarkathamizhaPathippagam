import { useState } from 'react'
import { LuHeart } from 'react-icons/lu'
import { AddToCartButton } from '@/components/cart/AddToCartButton'
import { ShareButton } from '@/components/common'
import { Button, QuantityInput } from '@/components/ui'
import { content } from '@/config/content'
import type { BookPurchasePanelProps } from '@/types'
import { maxQuantityFor } from '@/utils/cart'
import { cn } from '@/utils/cn'

const text = content.bookDetail

export const BookPurchasePanel = ({ book }: BookPurchasePanelProps) => {
  const [quantity, setQuantity] = useState(1)
  // TODO(feature): Persist the wishlist (and sync with the account) once it exists.
  const [inWishlist, setInWishlist] = useState(false)
  const outOfStock = book.stock <= 0

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end gap-3">
        <QuantityInput
          label={text.quantity}
          value={quantity}
          onChange={setQuantity}
          max={Math.max(1, maxQuantityFor(book))}
          disabled={outOfStock}
        />
        <AddToCartButton book={book} quantity={quantity} variant="primary" size="lg" className="flex-1 sm:flex-none" />
      </div>

      <div className="flex flex-wrap items-start gap-2">
        <Button variant="ghost" aria-pressed={inWishlist} onClick={() => setInWishlist((value) => !value)}>
          <LuHeart aria-hidden="true" className={cn('size-4', inWishlist && 'fill-current text-danger')} />
          {inWishlist ? text.inWishlist : text.addToWishlist}
        </Button>
        <ShareButton title={book.title} />
      </div>
    </div>
  )
}
