import type { Book } from '../book'
import type { ButtonSize, ButtonVariant } from './ui'
import type { CartLineDetail, CartTotals, Coupon } from '../cart'
import type { Toast } from '../toast'

export interface AddToCartButtonProps {
  book: Book
  /** Copies to add (detail page stepper). Defaults to 1. */
  quantity?: number
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  className?: string
}

export interface CartItemRowProps {
  line: CartLineDetail
}

export interface CartItemListProps {
  lines: CartLineDetail[]
}

export interface OrderSummaryProps {
  totals: CartTotals
  coupon: Coupon | null
  /** Disable checkout, e.g. when an item is out of stock. */
  checkoutBlocked: boolean
}

export interface CouponFormProps {
  subtotal: number
  /** The coupon currently saved in the cart, if any. */
  appliedCoupon: Coupon | null
  /** The saved coupon no longer applies because the subtotal dropped below its minimum. */
  belowMinimum: boolean
}

export interface ToasterProps {
  toasts: Toast[]
  onDismiss: (id: string) => void
}
