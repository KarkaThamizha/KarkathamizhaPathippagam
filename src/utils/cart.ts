import { EXPRESS_DAYS_FASTER, EXPRESS_SURCHARGE, FREE_SHIPPING_THRESHOLD } from '@/config/commerce'
import type {
  Book,
  CartLine,
  CartLineDetail,
  CartState,
  CartTotals,
  Coupon,
  DeliveryMethod,
  DeliveryOption,
  ShippingEstimate,
} from '@/types'
import { MAX_ORDER_QUANTITY } from './stock'

/** Most copies of this book one order can hold. */
export const maxQuantityFor = (book: Pick<Book, 'stock'>) => Math.max(0, Math.min(book.stock, MAX_ORDER_QUANTITY))

/** Joins cart lines with their books and checks them against current stock. Lines for unknown books are dropped. */
export const toLineDetails = (lines: CartLine[], books: Book[]): CartLineDetail[] =>
  lines.flatMap((line) => {
    const book = books.find((item) => item.id === line.bookId)
    if (!book) return []
    const max = maxQuantityFor(book)
    const purchasableQuantity = Math.min(line.quantity, max)
    return [
      {
        book,
        quantity: line.quantity,
        purchasableQuantity,
        lineTotal: purchasableQuantity * book.price,
        issue: max === 0 ? 'out-of-stock' : purchasableQuantity < line.quantity ? 'reduced' : 'none',
      },
    ]
  })

export const couponDiscount = (coupon: Coupon | null, subtotal: number) => {
  if (!coupon || subtotal < coupon.minSubtotal) return 0
  const raw = coupon.type === 'percent' ? (subtotal * coupon.value) / 100 : coupon.value
  return Math.min(Math.round(raw), subtotal)
}

/**
 * Standard and express options for a PIN code estimate. Standard is free from the threshold;
 * express always adds its surcharge and arrives sooner.
 */
export const getDeliveryOptions = (estimate: ShippingEstimate, amountAfterDiscount: number): DeliveryOption[] => {
  const standardCharge = amountAfterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : estimate.baseCharge
  return [
    { method: 'standard', charge: standardCharge, minDays: estimate.minDays, maxDays: estimate.maxDays },
    {
      method: 'express',
      charge: standardCharge + EXPRESS_SURCHARGE,
      minDays: Math.max(1, estimate.minDays - EXPRESS_DAYS_FASTER.min),
      maxDays: Math.max(1, estimate.maxDays - EXPRESS_DAYS_FASTER.max),
    },
  ]
}

/** All order maths in one place. Prices include GST, so there is no separate tax line. */
export const computeCartTotals = (
  details: CartLineDetail[],
  coupon: Coupon | null,
  estimate: ShippingEstimate | null,
  deliveryMethod: DeliveryMethod = 'standard',
): CartTotals => {
  const itemCount = details.reduce((sum, line) => sum + line.purchasableQuantity, 0)
  const subtotal = details.reduce((sum, line) => sum + line.lineTotal, 0)
  const discount = couponDiscount(coupon, subtotal)
  const afterDiscount = subtotal - discount
  const freeShipping = afterDiscount >= FREE_SHIPPING_THRESHOLD
  const option =
    estimate === null ? null : getDeliveryOptions(estimate, afterDiscount).find((item) => item.method === deliveryMethod)
  const shipping = option === null || option === undefined || itemCount === 0 ? null : option.charge

  return {
    itemCount,
    subtotal,
    discount,
    shipping,
    total: afterDiscount + (shipping ?? 0),
    freeShippingRemaining: freeShipping ? 0 : FREE_SHIPPING_THRESHOLD - afterDiscount,
    couponBelowMinimum: coupon !== null && subtotal < coupon.minSubtotal,
  }
}

export const emptyCart: CartState = { lines: [], couponCode: null, pincode: null }

/** Validates data read from storage (or another tab) before trusting it. */
export const parseStoredCart = (value: unknown): CartState => {
  if (typeof value !== 'object' || value === null) return emptyCart
  const raw = value as Partial<CartState>
  const lines = Array.isArray(raw.lines)
    ? raw.lines.filter(
        (line): line is CartLine =>
          typeof line?.bookId === 'string' && Number.isInteger(line?.quantity) && line.quantity > 0,
      )
    : []
  return {
    lines,
    couponCode: typeof raw.couponCode === 'string' ? raw.couponCode : null,
    pincode: typeof raw.pincode === 'string' ? raw.pincode : null,
  }
}
