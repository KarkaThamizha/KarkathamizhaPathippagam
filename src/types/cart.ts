import type { Book } from './book'

/** What the cart stores: only ids and quantities. Book data is loaded fresh so prices stay current. */
export interface CartLine {
  bookId: string
  quantity: number
}

export interface CartState {
  lines: CartLine[]
  couponCode: string | null
  pincode: string | null
}

export type CartAction =
  | { type: 'set-quantity'; bookId: string; quantity: number }
  | { type: 'remove'; bookId: string }
  | { type: 'restore'; line: CartLine; index: number }
  | { type: 'clear' }
  /** Drop lines whose book no longer exists. */
  | { type: 'retain'; bookIds: string[] }
  | { type: 'apply-coupon'; code: string }
  | { type: 'remove-coupon' }
  | { type: 'set-pincode'; pincode: string | null }
  /** Replace everything, e.g. when another tab changed the cart. */
  | { type: 'replace'; state: CartState }

export interface AddToCartResult {
  /** Copies actually added (may be less than requested because of stock / order limits). */
  added: number
  /** Quantity of this book in the cart afterwards. */
  quantity: number
  /** True when the requested amount was reduced to respect the limit. */
  limited: boolean
}

export interface RemovedCartLine {
  line: CartLine
  index: number
}

export interface CartContextValue {
  lines: CartLine[]
  /** Total number of copies across all lines. */
  itemCount: number
  couponCode: string | null
  pincode: string | null
  addItem: (book: Book, quantity?: number) => AddToCartResult
  setQuantity: (bookId: string, quantity: number) => void
  /** Removes a line and returns it so it can be restored (Undo). */
  removeItem: (bookId: string) => RemovedCartLine | null
  restoreLine: (removed: RemovedCartLine) => void
  clear: () => void
  /** Keep only lines for these book ids (used to drop books removed from the catalogue). */
  retainBooks: (bookIds: string[]) => void
  applyCoupon: (code: string) => void
  removeCoupon: () => void
  setPincode: (pincode: string | null) => void
}

/* Pricing */

export type CouponType = 'percent' | 'fixed'

export interface Coupon {
  code: string
  description: string
  type: CouponType
  /** Percent (0–100) or amount in the site currency. */
  value: number
  /** Order subtotal needed for the coupon to apply. */
  minSubtotal: number
}

export type ShippingRegion = 'tamil-nadu' | 'rest-of-india'

export interface ShippingEstimate {
  pincode: string
  region: ShippingRegion
  minDays: number
  maxDays: number
  /** Charge before the free-shipping threshold is applied. */
  baseCharge: number
}

/** A cart line joined with its book and checked against current stock. */
export type CartLineIssue = 'none' | 'reduced' | 'out-of-stock'

export interface CartLineDetail {
  book: Book
  /** Quantity in the cart. */
  quantity: number
  /** Quantity that can actually be bought now (limited by stock and the order limit). */
  purchasableQuantity: number
  lineTotal: number
  issue: CartLineIssue
}

export interface CartTotals {
  itemCount: number
  subtotal: number
  discount: number
  /** null until a PIN code has been estimated. */
  shipping: number | null
  total: number
  /** How much more to spend for free shipping (0 when already free). */
  freeShippingRemaining: number
  /** The coupon is saved but the subtotal is below its minimum. */
  couponBelowMinimum: boolean
}
