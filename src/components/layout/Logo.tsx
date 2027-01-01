import { LuBookOpen } from 'react-icons/lu'
import { Link } from 'react-router'
import { site } from '@/config/site'
import { paths } from '@/routes/paths'
import type { LogoProps } from '@/types'
import { cn } from '@/utils/cn'

// TODO(content): Replace the icon + wordmark with the real logo asset when it is ready.
export const Logo = ({ className }: LogoProps) => (
  <Link to={paths.home} className={cn('inline-flex min-w-0 items-center gap-2', className)}>
    <span className="grid size-10 shrink-0 place-items-center rounded-control bg-primary text-primary-foreground">
      <LuBookOpen aria-hidden="true" className="size-5" />
    </span>
    <span className="flex min-w-0 flex-col leading-tight">
      <span className="truncate font-heading text-lg font-semibold">{site.shortName}</span>
      <span className="hidden truncate text-xs text-muted-foreground sm:block">{site.tagline}</span>
    </span>
  </Link>
)
