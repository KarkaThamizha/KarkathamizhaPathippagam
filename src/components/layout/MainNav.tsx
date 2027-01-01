import { Link, useLocation } from 'react-router'
import { Container } from '@/components/ui'
import type { MainNavProps } from '@/types'
import { cn } from '@/utils/cn'
import { findActiveNavPath } from '@/utils/navigation'
import { NavDropdown } from './NavDropdown'

/** Desktop category bar (lg and up). Mobile uses MobileMenu. */
export const MainNav = ({ items }: MainNavProps) => {
  const { pathname, search } = useLocation()
  const activePath = findActiveNavPath(items, pathname, search)

  return (
    <nav aria-label="Main" className="hidden bg-primary text-primary-foreground lg:block">
      <Container>
        <ul className="flex items-center">
          {items.map((item) => (
            <li key={item.label}>
              {item.children ? (
                <NavDropdown item={item} />
              ) : (
                <Link
                  to={item.to}
                  aria-current={item.to === activePath ? 'page' : undefined}
                  className={cn(
                    'inline-flex h-12 items-center px-3 text-sm font-medium hover:bg-primary-foreground/10',
                    item.to === activePath && 'bg-primary-foreground/15',
                  )}
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  )
}
