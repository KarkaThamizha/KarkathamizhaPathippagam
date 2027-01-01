import type { Address, CheckoutContact, DeliveryMethod, PaymentMethod } from './checkout'

/** A snapshot of a book at the time of ordering (prices never change afterwards). */
export interface OrderLine {
  bookId: string
  slug: string
  title: string
  authorName: string
  price: number
  quantity: number
  lineTotal: number
}

export type PaymentStatus = 'paid' | 'pending'

export interface OrderTotals {
  subtotal: number
  discount: number
  couponCode: string | null
  shipping: number
  total: number
}

export interface Order {
  /** e.g. KP-20261008-4821 */
  id: string
  /** ISO 8601 date-time. */
  createdAt: string
  contact: CheckoutContact
  deliveryAddress: Address
  billingAddress: Address
  deliveryMethod: DeliveryMethod
  paymentMethod: PaymentMethod
  /** Online payments are paid at checkout; cash on delivery stays pending. */
  paymentStatus: PaymentStatus
  lines: OrderLine[]
  totals: OrderTotals
  /** ISO dates for the delivery window. */
  estimatedDelivery: { from: string; to: string }
}

export type PlaceOrderInput = Omit<Order, 'id' | 'createdAt' | 'paymentStatus'>
