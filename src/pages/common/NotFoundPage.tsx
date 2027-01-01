import { useLocation } from 'react-router'
import { Seo } from '@/components/common'
import { ButtonLink, Container, Section } from '@/components/ui'
import { content } from '@/config/content'
import { paths } from '@/routes/paths'

export const NotFoundPage = () => {
  const { pathname } = useLocation()

  return (
    <Section spacing="lg">
      <Seo title={content.notFound.title} path={pathname} />
      <Container className="flex flex-col items-center gap-4 text-center">
        <p className="font-heading text-6xl font-bold text-link sm:text-8xl">404</p>
        <h1 className="text-2xl font-bold sm:text-3xl">{content.notFound.title}</h1>
        <p className="max-w-md text-muted-foreground">{content.notFound.text}</p>
        <ButtonLink to={paths.home}>{content.notFound.back}</ButtonLink>
      </Container>
    </Section>
  )
}
