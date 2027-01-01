import { useQuery } from '@tanstack/react-query'
import { shippingService } from '@/services/shippingService'
import { queryKeys } from './queryKeys'

/** Delivery estimate for the saved PIN code. Disabled until one is entered. */
export const useShippingEstimate = (pincode: string | null) =>
  useQuery({
    queryKey: queryKeys.shipping.estimate(pincode ?? ''),
    queryFn: () => shippingService.estimate(pincode ?? ''),
    enabled: pincode !== null,
    retry: false,
  })
