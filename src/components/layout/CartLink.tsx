import { LuShoppingCart } from 'react-icons/lu'
import { Link } from 'react-router'
import { iconButtonClasses } from '@/components/ui'
import { content } from '@/config/content'
import { paths } from '@/routes/paths'
import type { CartLinkProps } from '@/types'

/** Header cart icon with the number of items (the Header passes `count` from useCart). */
export const CartLink = ({ count = 0 }: CartLinkProps) => {
  const label = `${content.header.cart}, ${count} ${count === 1 ? 'item' : 'items'}`

  return (
    <Link to={paths.cart} aria-label={label} title={label} className={iconButtonClasses('ghost', 'md')}>
      <LuShoppingCart aria-hidden="true" className="size-5" />
      {count > 0 && (
        <span
          aria-hidden="true"
          className="absolute -top-0.5 -right-0.5 grid min-w-5 place-items-center rounded-pill bg-accent px-1 text-[0.6875rem] leading-5 font-semibold text-accent-foreground"
        >
          {count > 99 ? '99+' : count}
        </span>
      )}
    </Link>
  )
}
