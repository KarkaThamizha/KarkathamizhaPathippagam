import type { Coupon } from '@/types'

// TODO(api): Mock coupons. Real codes must be validated on the server.
export const coupons: Coupon[] = [
  { code: 'WELCOME10', description: '10% off your order', type: 'percent', value: 10, minSubtotal: 0 },
  { code: 'FLAT50', description: '₹50 off orders of ₹300 or more', type: 'fixed', value: 50, minSubtotal: 300 },
]
