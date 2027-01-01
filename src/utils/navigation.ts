import type { NavItem } from '@/types'

/**
 * The `to` of the nav item that best matches the current URL, or undefined.
 * Unlike NavLink, this understands query strings, so "All Books" (/books) and
 * "Deals & Offers" (/books?sale=1) are never active at the same time.
 */
export const findActiveNavPath = (items: NavItem[], pathname: string, search: string) => {
  const current = new URLSearchParams(search)

  const matches = items.filter((item) => {
    const [path, query = ''] = item.to.split('?')
    if (path !== pathname) return false
    return [...new URLSearchParams(query)].every(([key, value]) => current.getAll(key).includes(value))
  })

  // Prefer the most specific match (the one with the longest query string).
  return matches.sort((a, b) => b.to.length - a.to.length)[0]?.to
}
