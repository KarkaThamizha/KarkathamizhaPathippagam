import { useEffect, useRef, useState } from 'react'
import { Button, Checkbox } from '@/components/ui'
import { content } from '@/config/content'
import { useAnalyticsChoice } from '@/hooks/useAnalyticsChoice'
import { getAnalyticsChoice, onOpenCookieSettings, saveAnalyticsChoice } from '@/utils/cookieConsent'

const text = content.cookies
const barClasses = 'fixed inset-x-0 bottom-0 z-40 max-h-[90dvh] overflow-y-auto border-t border-border bg-surface p-4 text-foreground shadow-lg'

/** Asks once for permission for analytics cookies. The link in the footer opens it again. */
export const CookieConsent = () => {
  const choice = useAnalyticsChoice()
  const [settings, setSettings] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [saved, setSaved] = useState(false)
  const title = useRef<HTMLHeadingElement>(null)

  const openSettings = () => {
    setAnalytics(getAnalyticsChoice() === true)
    setSaved(false)
    setSettings(true)
  }

  useEffect(() => onOpenCookieSettings(openSettings), [])

  useEffect(() => {
    if (settings) title.current?.focus()
  }, [settings])

  useEffect(() => {
    if (!saved) return
    const timer = window.setTimeout(() => setSaved(false), 3000)
    return () => window.clearTimeout(timer)
  }, [saved])

  const save = (allowed: boolean) => {
    saveAnalyticsChoice(allowed)
    setSettings(false)
    setSaved(true)
  }

  if (saved) {
    return (
      <div className={barClasses}>
        <p role="status" className="mx-auto max-w-5xl text-sm">
          ✓ {text.saved}
        </p>
      </div>
    )
  }
  if (choice !== null && !settings) return null

  return (
    <section aria-labelledby="cookie-title" className={barClasses}>
      <div className="mx-auto flex max-w-5xl flex-col gap-3">
        <h2 id="cookie-title" ref={title} tabIndex={-1} className="font-heading text-lg font-semibold outline-none">
          {text.title}
        </h2>
        <p className="text-sm text-muted-foreground">{text.text}</p>
        {settings && (
          <div className="flex flex-col">
            <Checkbox label={`${text.essential}: ${text.essentialHint}`} checked disabled />
            <Checkbox
              label={`${text.analytics}: ${text.analyticsHint}`}
              checked={analytics}
              onChange={(event) => setAnalytics(event.target.checked)}
            />
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          {settings ? (
            <>
              <Button variant="outline" onClick={() => setSettings(false)}>
                {text.cancel}
              </Button>
              <Button onClick={() => save(analytics)}>{text.save}</Button>
            </>
          ) : (
            <>
              <Button variant="outline" onClick={() => save(false)}>
                {text.reject}
              </Button>
              <Button variant="outline" onClick={openSettings}>
                {text.customize}
              </Button>
              <Button onClick={() => save(true)}>{text.accept}</Button>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
