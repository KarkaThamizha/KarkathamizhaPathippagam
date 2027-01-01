import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { useAnalyticsChoice } from '@/hooks/useAnalyticsChoice'
import { currentToken } from '@/services/centralLogin'
import type { PageTracker } from '@/types'
import { getVisitor, setVisitor } from '@/utils/cookieConsent'
import { startPageTracker } from '@/utils/pageTracker'
import { storage, storageKeys } from '@/utils/storage'

const apiUrl = (import.meta.env.VITE_API_URL ?? '').trim()

/** Page analytics for every page, only while the visitor allows analytics cookies. Shows nothing. */
export const PageTracking = () => {
  const { pathname } = useLocation()
  const allowed = useAnalyticsChoice() === true
  const tracker = useRef<PageTracker | null>(null)

  useEffect(() => {
    if (!apiUrl || !allowed) return
    const started = startPageTracker({
      apiUrl,
      loginUrl: (import.meta.env.VITE_LOGIN_URL ?? '').trim(),
      token: currentToken,
      savedToken: () => storage.get(storageKeys.accessToken),
      getVisitor,
      setVisitor,
    })
    tracker.current = started
    return () => {
      started.stop()
      tracker.current = null
    }
  }, [allowed])

  useEffect(() => tracker.current?.open(pathname), [allowed, pathname])

  return null
}
