import { useEffect, useMemo } from 'react'
import type { DeliveryMethod } from '@/types'
import { computeCartTotals, getDeliveryOptions, toLineDetails } from '@/utils/cart'
import { useCartBooks } from './queries/useCartBooks'
import { useCoupon } from './queries/useCoupon'
import { useShippingEstimate } from './queries/useShippingEstimate'
import { useCart } from './useCart'

/**
 * Everything the cart page needs: cart lines joined with current book data, the applied coupon,
 * the shipping estimate and the totals. Cart lines keep their order.
 */
export const useCartSummary = (
  deliveryMethod: DeliveryMethod = 'standard',
  /** PIN code to estimate shipping for; defaults to the one saved in the cart (checkout passes the form's). */
  pincode?: string | null,
) => {
  const cart = useCart()
  const bookIds = useMemo(() => cart.lines.map((line) => line.bookId), [cart.lines])
  const books = useCartBooks(bookIds)
  const coupon = useCoupon(cart.couponCode)
  const estimate = useShippingEstimate(pincode === undefined ? cart.pincode : pincode)

  const details = useMemo(() => toLineDetails(cart.lines, books.data ?? []), [cart.lines, books.data])

  // Sync with the catalogue: once fresh book data has loaded, drop lines for books that no longer exist.
  const { retainBooks } = cart
  useEffect(() => {
    if (!books.isSuccess || books.isPlaceholderData) return
    const known = books.data.map((book) => book.id)
    if (bookIds.some((id) => !known.includes(id))) retainBooks(known)
  }, [books.isSuccess, books.isPlaceholderData, books.data, bookIds, retainBooks])
  const couponData = coupon.data ?? null
  const estimateData = estimate.data ?? null
  const totals = useMemo(
    () => computeCartTotals(details, couponData, estimateData, deliveryMethod),
    [details, couponData, estimateData, deliveryMethod],
  )
  const deliveryOptions = useMemo(
    () => (estimateData ? getDeliveryOptions(estimateData, totals.subtotal - totals.discount) : []),
    [estimateData, totals.subtotal, totals.discount],
  )

  return {
    cart,
    books,
    details,
    totals,
    coupon: couponData,
    estimate: estimateData,
    deliveryOptions,
    estimateQuery: estimate,
    checkoutBlocked: details.some((line) => line.issue === 'out-of-stock'),
  }
}
