import { useState } from 'react'
import { LuMenu, LuUser } from 'react-icons/lu'
import { Link, useLocation } from 'react-router'
import { Container, IconButton, iconButtonClasses } from '@/components/ui'
import { content } from '@/config/content'
import { mainNav, utilityNav } from '@/config/navigation'
import { useAuth } from '@/hooks/useAuth'
import { useCart } from '@/hooks/useCart'
import { paths } from '@/routes/paths'
import type { LoginReturn } from '@/types'
import { CartLink } from './CartLink'
import { Logo } from './Logo'
import { MainNav } from './MainNav'
import { MobileMenu } from './MobileMenu'
import { SearchBar } from './SearchBar'
import { ThemeToggle } from './ThemeToggle'

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const { itemCount } = useCart()
  const { user, logout } = useAuth()
  const { pathname, search } = useLocation()
  const returnTo: LoginReturn = { from: `${pathname}${search}` }

  return (
    <header className="border-b border-border bg-surface">
      {/* Top bar: secondary links and account (desktop only; these live in the mobile menu on phones). */}
      <div className="hidden bg-inverse text-inverse-foreground md:block">
        <Container className="flex h-10 items-center justify-between gap-4 text-sm">
          <nav aria-label="Secondary">
            <ul className="flex gap-5">
              {utilityNav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-inverse-muted hover:text-inverse-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {user ? (
            <p className="flex min-w-0 gap-2 text-inverse-muted">
              <span className="max-w-48 truncate">
                {content.header.greeting} {user.name}
              </span>
              <button
                type="button"
                onClick={logout}
                className="font-medium text-inverse-foreground underline-offset-4 hover:underline"
              >
                {content.header.logout}
              </button>
            </p>
          ) : (
            <p className="text-inverse-muted">
              {content.header.welcome}{' '}
              <Link to={paths.login} state={returnTo} className="font-medium text-inverse-foreground underline-offset-4 hover:underline">
                {content.header.login}
              </Link>{' '}
              or{' '}
              <Link to={paths.register} state={returnTo} className="font-medium text-inverse-foreground underline-offset-4 hover:underline">
                {content.header.register}
              </Link>
            </p>
          )}
        </Container>
      </div>

      <Container className="flex items-center gap-3 py-3 md:gap-6 md:py-4">
        <IconButton
          icon={LuMenu}
          label={content.header.menu}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
          className="-ml-2 lg:hidden"
        />
        <Logo className="mr-auto" />
        <SearchBar id="header-search-desktop" className="hidden w-full max-w-md lg:block" />
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Link to={paths.account} aria-label="My account" title="My account" className={iconButtonClasses('ghost', 'md')}>
            <LuUser aria-hidden="true" className="size-5" />
          </Link>
          <CartLink count={itemCount} />
        </div>
      </Container>

      <Container className="pb-3 lg:hidden">
        <SearchBar id="header-search-mobile" />
      </Container>

      <MainNav items={mainNav} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  )
}
