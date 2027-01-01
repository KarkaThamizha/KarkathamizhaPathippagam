import { useSyncExternalStore } from 'react'
import { getAnalyticsChoice, onAnalyticsChoice } from '@/utils/cookieConsent'

/** true: accepted, false: rejected, null: not asked yet. */
export const useAnalyticsChoice = (): boolean | null =>
  useSyncExternalStore(onAnalyticsChoice, getAnalyticsChoice, () => false)
