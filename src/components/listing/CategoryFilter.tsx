import { Link } from 'react-router'
import { content } from '@/config/content'
import { paths, toCategory } from '@/routes/paths'
import type { CategoryFilterProps } from '@/types'
import { cn } from '@/utils/cn'

const linkClasses = (active: boolean) =>
  cn(
    'flex min-h-10 items-center justify-between gap-3 rounded-control px-2 text-sm hover:bg-surface-muted',
    active && 'bg-secondary font-semibold text-secondary-foreground hover:bg-secondary',
  )

/** Categories are separate routes, so they are links rather than checkboxes. */
export const CategoryFilter = ({ facets, activeCategory, search }: CategoryFilterProps) => (
  <nav aria-label={content.listing.categoryLegend}>
    <h3 className="mb-2 font-heading text-base font-semibold">{content.listing.categoryLegend}</h3>
    <ul className="-mx-2 flex flex-col">
      <li>
        <Link
          to={`${paths.books}${search}`}
          aria-current={activeCategory === '' ? 'page' : undefined}
          className={linkClasses(activeCategory === '')}
        >
          {content.listing.allCategories}
        </Link>
      </li>
      {facets.map((facet) => {
        const active = facet.value === activeCategory
        return (
          <li key={facet.value}>
            <Link
              to={`${toCategory(facet.value)}${search}`}
              aria-current={active ? 'page' : undefined}
              className={linkClasses(active)}
            >
              <span className="min-w-0 break-words">{facet.label}</span>
              <span className="text-xs text-muted-foreground">{facet.count}</span>
            </Link>
          </li>
        )
      })}
    </ul>
  </nav>
)
