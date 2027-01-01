import { useId, useRef, useState } from 'react'
import type { FocusEvent, KeyboardEvent } from 'react'
import { LuChevronDown } from 'react-icons/lu'
import { NavLink } from 'react-router'
import type { NavDropdownProps } from '@/types'
import { cn } from '@/utils/cn'

/** Disclosure-style dropdown for the desktop main nav. Opens on click, closes on Esc, blur or link click. */
export const NavDropdown = ({ item }: NavDropdownProps) => {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const buttonRef = useRef<HTMLButtonElement>(null)

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      buttonRef.current?.focus()
    }
  }

  return (
    <div className="relative" onBlur={handleBlur} onKeyDown={handleKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-12 items-center gap-1 px-3 text-sm font-medium hover:bg-primary-foreground/10"
      >
        {item.label}
        <LuChevronDown aria-hidden="true" className={cn('size-4 transition-transform', open && 'rotate-180')} />
      </button>
      <ul
        id={menuId}
        hidden={!open}
        className="absolute top-full right-0 z-30 min-w-48 rounded-card border border-border bg-surface py-2 text-foreground shadow-elevated"
      >
        {item.children?.map((child) => (
          <li key={child.to}>
            <NavLink
              to={child.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                cn('block px-4 py-2 text-sm hover:bg-surface-muted', isActive && 'font-semibold text-link')
              }
            >
              {child.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  )
}
