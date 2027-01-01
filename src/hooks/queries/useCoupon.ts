import { useQuery } from '@tanstack/react-query'
import { couponService } from '@/services/couponService'
import { queryKeys } from './queryKeys'

/** The saved coupon's details. Disabled when no code is applied. */
export const useCoupon = (code: string | null) =>
  useQuery({
    queryKey: queryKeys.coupons.byCode(code ?? ''),
    queryFn: () => couponService.getByCode(code ?? ''),
    enabled: code !== null,
  })
