import { coupons } from '@/data/coupons'
import type { Coupon } from '@/types'
import { mockResponse } from './mockDelay'

// TODO(api): Replace with GET /coupons/:code (server-side validation).
export const couponService = {
  /** Resolves to null for unknown codes. Codes are case-insensitive. */
  getByCode: (code: string): Promise<Coupon | null> =>
    mockResponse(coupons.find((coupon) => coupon.code === code.trim().toUpperCase()) ?? null, 300),
}
