import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { Seo } from '@/components/common'
import { Alert, Container, Section } from '@/components/ui'
import { content } from '@/config/content'
import { startLogin } from '@/services/centralLogin'
import type { LoginRedirectProps, LoginReturn } from '@/types'

/** Opens the central login page, or the page for a new account. */
export const LoginRedirectPage = ({ title, path, register = false }: LoginRedirectProps) => {
  const { state } = useLocation()
  const started = useRef(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (started.current) return
    started.current = true
    startLogin((state as LoginReturn | null) ?? {}, register).catch(() => setFailed(true))
  }, [state, register])

  return (
    <Section spacing="lg">
      <Seo title={title} path={path} noIndex />
      <Container className="flex flex-col items-center gap-4 text-center">
        <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
        {failed ? <Alert variant="error" title={content.auth.openFailed} /> : <p role="status">{content.auth.opening}</p>}
      </Container>
    </Section>
  )
}
