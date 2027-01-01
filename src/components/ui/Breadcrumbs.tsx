import { LuChevronRight } from 'react-icons/lu'
import { Link } from 'react-router'
import type { BreadcrumbsProps } from '@/types'
import { cn } from '@/utils/cn'

export const Breadcrumbs = ({ items, className }: BreadcrumbsProps) => (
  <nav aria-label="Breadcrumb" className={cn('text-sm', className)}>
    <ol className="flex flex-wrap items-center gap-1 text-muted-foreground">
      {items.map((item, index) => (
        <li key={`${item.label}-${index}`} className="flex min-w-0 items-center gap-1">
          {index > 0 && <LuChevronRight aria-hidden="true" className="size-3.5 shrink-0" />}
          {item.to ? (
            <Link to={item.to} className="truncate hover:text-foreground hover:underline">
              {item.label}
            </Link>
          ) : (
            <span aria-current="page" className="truncate text-foreground">
              {item.label}
            </span>
          )}
        </li>
      ))}
    </ol>
  </nav>
)
