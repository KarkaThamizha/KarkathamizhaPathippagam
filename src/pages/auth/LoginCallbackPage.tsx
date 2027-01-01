import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { Seo } from '@/components/common'
import { Alert, ButtonLink, Container, Section } from '@/components/ui'
import { content } from '@/config/content'
import { useAuth } from '@/hooks/useAuth'
import { paths } from '@/routes/paths'
import { finishLogin } from '@/services/centralLogin'

/** /auth/callback: the central login page sends the user back here. */
export const LoginCallbackPage = () => {
  const { loginSuccess } = useAuth()
  const { search } = useLocation()
  const navigate = useNavigate()
  const started = useRef(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (started.current) return // The code works only once.
    started.current = true
    finishLogin(search)
      .then(({ from }) => {
        loginSuccess()
        void navigate(from ?? paths.home, { replace: true })
      })
      .catch(() => setFailed(true))
  }, [search, loginSuccess, navigate])

  return (
    <Section spacing="lg">
      <Seo title={content.header.login} path={paths.loginCallback} noIndex />
      <Container className="flex flex-col items-center gap-4 text-center">
        <h1 className="text-3xl font-bold sm:text-4xl">{content.header.login}</h1>
        {failed ? (
          <>
            <Alert variant="error" title={content.auth.failed} />
            <ButtonLink to={paths.login}>{content.auth.retry}</ButtonLink>
          </>
        ) : (
          <p role="status">{content.auth.finishing}</p>
        )}
      </Container>
    </Section>
  )
}
