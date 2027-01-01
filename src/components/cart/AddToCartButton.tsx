import { LuShoppingCart } from 'react-icons/lu'
import { Button } from '@/components/ui'
import { content } from '@/config/content'
import { useCart } from '@/hooks/useCart'
import { useToast } from '@/hooks/useToast'
import { paths } from '@/routes/paths'
import type { AddToCartButtonProps } from '@/types'

const text = content.cart

/** Adds a book to the cart and confirms with a toast. Disabled when the book is out of stock. */
export const AddToCartButton = ({
  book,
  quantity = 1,
  variant = 'secondary',
  size = 'sm',
  fullWidth,
  className,
}: AddToCartButtonProps) => {
  const { addItem } = useCart()
  const toast = useToast()
  const outOfStock = book.stock <= 0

  const handleClick = () => {
    const result = addItem(book, quantity)
    toast.show(
      result.added === 0 || result.limited
        ? { message: text.addedLimited(book.title, result.quantity), action: { label: text.viewCart, to: paths.cart } }
        : { message: text.added(book.title), tone: 'success', action: { label: text.viewCart, to: paths.cart } },
    )
  }

  return (
    <Button
      variant={variant}
      size={size}
      fullWidth={fullWidth}
      disabled={outOfStock}
      onClick={handleClick}
      className={className}
    >
      {size !== 'sm' && <LuShoppingCart aria-hidden="true" className="size-5" />}
      {outOfStock ? text.outOfStock : text.addToCart}
      <span className="sr-only">: {book.title}</span>
    </Button>
  )
}
