import { Seo } from '@/components/common'
import { ButtonLink, Container, Section } from '@/components/ui'
import { content } from '@/config/content'
import { paths } from '@/routes/paths'
import type { ComingSoonPageProps } from '@/types'

/** Temporary page for routes that are not converted from the old template yet. */
export const ComingSoonPage = ({ title, path }: ComingSoonPageProps) => (
  <Section spacing="lg">
    <Seo title={title} path={path} />
    <Container className="flex flex-col items-center gap-4 text-center">
      <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
      <p className="max-w-md text-muted-foreground">{content.comingSoon.text}</p>
      <ButtonLink to={paths.home}>{content.comingSoon.back}</ButtonLink>
    </Container>
  </Section>
)
