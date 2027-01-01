import { Link, NavLink, useLocation } from 'react-router'
import { Drawer } from '@/components/ui'
import { content } from '@/config/content'
import { mainNav, utilityNav } from '@/config/navigation'
import { site } from '@/config/site'
import { useAuth } from '@/hooks/useAuth'
import { paths } from '@/routes/paths'
import type { MobileMenuProps } from '@/types'
import { cn } from '@/utils/cn'
import { findActiveNavPath } from '@/utils/navigation'
import { SocialLinks } from './SocialLinks'

const linkClasses = (isActive: boolean) =>
  cn('flex min-h-11 items-center rounded-control px-3 text-base hover:bg-surface-muted', isActive && 'font-semibold text-link')

export const MobileMenu = ({ open, onClose }: MobileMenuProps) => {
  const { pathname, search } = useLocation()
  const { user, logout } = useAuth()
  const activePath = findActiveNavPath(mainNav, pathname, search)

  return (
    <Drawer open={open} onClose={onClose} title={content.header.menuTitle}>
      <nav aria-label="Mobile" className="flex flex-col gap-6 p-3">
        <ul className="flex flex-col">
          {mainNav.map((item) => (
            <li key={item.label}>
              {item.children ? (
                <>
                  <p className="px-3 pt-3 pb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                    {item.label}
                  </p>
                  <ul>
                    {item.children.map((child) => (
                      <li key={child.to}>
                        <NavLink to={child.to} onClick={onClose} className={({ isActive }) => linkClasses(isActive)}>
                          {child.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <Link
                  to={item.to}
                  onClick={onClose}
                  aria-current={item.to === activePath ? 'page' : undefined}
                  className={linkClasses(item.to === activePath)}
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <ul className="flex flex-col border-t border-border pt-4">
          {utilityNav.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} onClick={onClose} className={({ isActive }) => linkClasses(isActive)}>
                {item.label}
              </NavLink>
            </li>
          ))}
          <li>
            {user ? (
              <button type="button" onClick={logout} className={cn(linkClasses(false), 'w-full')}>
                {content.header.logout} ({user.name})
              </button>
            ) : (
              <Link to={paths.login} state={{ from: `${pathname}${search}` }} onClick={onClose} className={linkClasses(false)}>
                {content.header.login}
              </Link>
            )}
          </li>
        </ul>

        <SocialLinks links={site.socialLinks} size="sm" className="px-3 text-muted-foreground" />
      </nav>
    </Drawer>
  )
}
