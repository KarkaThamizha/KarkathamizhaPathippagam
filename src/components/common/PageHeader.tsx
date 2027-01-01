import { Breadcrumbs, Container } from '@/components/ui'
import type { PageHeaderProps } from '@/types'

/** Page title band with optional breadcrumbs and intro. Renders the page's <h1>. */
export const PageHeader = ({ title, description, breadcrumbs }: PageHeaderProps) => (
  <div className="border-b border-border bg-surface-muted">
    <Container className="flex flex-col gap-2 py-6 md:py-8">
      {breadcrumbs && breadcrumbs.length > 0 && <Breadcrumbs items={breadcrumbs} />}
      <h1 className="text-2xl font-bold break-words sm:text-3xl">{title}</h1>
      {description && <div className="max-w-prose text-muted-foreground">{description}</div>}
    </Container>
  </div>
)
