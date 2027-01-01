import type { FormEvent } from 'react'
import { LuSearch } from 'react-icons/lu'
import { useNavigate } from 'react-router'
import { content } from '@/config/content'
import { toSearch } from '@/routes/paths'
import type { SearchBarProps } from '@/types'
import { cn } from '@/utils/cn'

export const SearchBar = ({ id, className }: SearchBarProps) => {
  const navigate = useNavigate()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const query = String(new FormData(event.currentTarget).get('q') ?? '').trim()
    if (query) void navigate(toSearch(query))
  }

  return (
    <form role="search" onSubmit={handleSubmit} className={cn('relative', className)}>
      <label htmlFor={id} className="sr-only">
        {content.header.searchLabel}
      </label>
      <input
        id={id}
        name="q"
        type="search"
        placeholder={content.header.searchPlaceholder}
        className="h-10 w-full min-w-0 rounded-pill border border-input bg-surface pr-12 pl-4 text-sm placeholder:text-muted-foreground"
      />
      <button
        type="submit"
        aria-label={content.header.searchLabel}
        className="absolute top-0 right-0 grid h-10 w-11 place-items-center rounded-r-pill text-muted-foreground hover:text-foreground"
      >
        <LuSearch aria-hidden="true" className="size-5" />
      </button>
    </form>
  )
}
