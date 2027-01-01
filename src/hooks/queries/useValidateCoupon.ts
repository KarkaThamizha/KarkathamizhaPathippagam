import { useMutation, useQueryClient } from '@tanstack/react-query'
import { couponService } from '@/services/couponService'
import { queryKeys } from './queryKeys'

/** Looks up a code entered by the user and caches the result for useCoupon. */
export const useValidateCoupon = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: couponService.getByCode,
    onSuccess: (coupon, code) => {
      queryClient.setQueryData(queryKeys.coupons.byCode(code), coupon)
    },
  })
}
