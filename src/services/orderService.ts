import { MAX_STORED_ORDERS } from '@/config/commerce'
import type { Order, PlaceOrderInput } from '@/types'
import { storage, storageKeys } from '@/utils/storage'
import { mockResponse } from './mockDelay'

/*
 * TODO(api): Mock order backend. Orders are kept in browser storage so the confirmation page
 * survives a reload. The real API must re-price the cart, check stock and validate the coupon
 * on the server, and create the payment with the gateway (e.g. Razorpay) before confirming.
 */

const readOrders = (): Order[] => {
  const stored = storage.getJSON<unknown>(storageKeys.orders)
  return Array.isArray(stored) ? (stored as Order[]) : []
}

const createOrderId = (date: Date) => {
  const stamp = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}`
  return `KP-${stamp}-${String(Math.floor(1000 + Math.random() * 9000))}`
}

export const orderService = {
  placeOrder: (input: PlaceOrderInput): Promise<Order> => {
    const now = new Date()
    const order: Order = {
      ...input,
      id: createOrderId(now),
      createdAt: now.toISOString(),
      // Mock gateway: online payments succeed; cash on delivery is collected later.
      paymentStatus: input.paymentMethod === 'online' ? 'paid' : 'pending',
    }
    storage.setJSON(storageKeys.orders, [order, ...readOrders()].slice(0, MAX_STORED_ORDERS))
    return mockResponse(order, input.paymentMethod === 'online' ? 1200 : 700)
  },

  /** Resolves to null when the order is unknown (the page shows 404). */
  getById: (id: string): Promise<Order | null> =>
    mockResponse(readOrders().find((order) => order.id === id) ?? null),
}
