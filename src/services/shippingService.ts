import { PINCODE_PATTERN, SHIPPING_RATES } from '@/config/commerce'
import type { ShippingEstimate, ShippingRegion } from '@/types'
import { mockResponse } from './mockDelay'

// TODO(api): Replace with a courier serviceability/rates API. Tamil Nadu PIN codes start with 60–64.
const regionFor = (pincode: string): ShippingRegion => (/^6[0-4]/.test(pincode) ? 'tamil-nadu' : 'rest-of-india')

export const shippingService = {
  estimate: (pincode: string): Promise<ShippingEstimate> => {
    if (!PINCODE_PATTERN.test(pincode)) {
      return Promise.reject(new Error('Invalid PIN code'))
    }
    const region = regionFor(pincode)
    return mockResponse({ pincode, region, ...SHIPPING_RATES[region] }, 300)
  },
}
