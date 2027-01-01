import { LuChevronLeft, LuChevronRight } from 'react-icons/lu'
import { Link } from 'react-router'
import type { PaginationProps } from '@/types'
import { cn } from '@/utils/cn'
import { getPaginationItems } from '@/utils/pagination'
import { buttonClasses } from './buttonStyles'

const pageClasses = 'min-w-10 px-2'

export const Pagination = ({ page, totalPages, getHref, onNavigate, className }: PaginationProps) => {
  if (totalPages <= 1) return null

  const items = getPaginationItems(page, totalPages)
  const linkProps = (target: number) => ({
    to: getHref(target),
    preventScrollReset: true,
    onClick: () => onNavigate?.(target),
  })

  return (
    <nav aria-label="Pagination" className={cn('flex items-center justify-center gap-1', className)}>
      {page > 1 ? (
        <Link {...linkProps(page - 1)} className={buttonClasses({ variant: 'outline' })}>
          <LuChevronLeft aria-hidden="true" className="size-4" />
          <span className="sr-only sm:not-sr-only">Previous</span>
        </Link>
      ) : (
        <span aria-hidden="true" className={cn(buttonClasses({ variant: 'outline' }), 'pointer-events-none opacity-50')}>
          <LuChevronLeft className="size-4" />
          <span className="sr-only sm:not-sr-only">Previous</span>
        </span>
      )}

      {/* Phones: compact "Page x of y"; larger screens: page numbers. */}
      <p className="px-3 text-sm text-muted-foreground sm:hidden">
        Page {page} of {totalPages}
      </p>
      <ul className="hidden items-center gap-1 sm:flex">
        {items.map((item) =>
          typeof item === 'number' ? (
            <li key={item}>
              {item === page ? (
                <span aria-current="page" className={cn(buttonClasses({ variant: 'primary' }), pageClasses)}>
                  {item}
                </span>
              ) : (
                <Link
                  {...linkProps(item)}
                  aria-label={`Page ${item}`}
                  className={cn(buttonClasses({ variant: 'ghost' }), pageClasses)}
                >
                  {item}
                </Link>
              )}
            </li>
          ) : (
            <li key={item} aria-hidden="true" className="px-1 text-muted-foreground">
              …
            </li>
          ),
        )}
      </ul>

      {page < totalPages ? (
        <Link {...linkProps(page + 1)} className={buttonClasses({ variant: 'outline' })}>
          <span className="sr-only sm:not-sr-only">Next</span>
          <LuChevronRight aria-hidden="true" className="size-4" />
        </Link>
      ) : (
        <span aria-hidden="true" className={cn(buttonClasses({ variant: 'outline' }), 'pointer-events-none opacity-50')}>
          <span className="sr-only sm:not-sr-only">Next</span>
          <LuChevronRight className="size-4" />
        </span>
      )}
    </nav>
  )
}
