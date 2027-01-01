import { useId } from 'react'
import { LuChevronDown } from 'react-icons/lu'
import type { SelectProps } from '@/types'
import { cn } from '@/utils/cn'

export const Select = ({
  label,
  hideLabel = false,
  options,
  layout = 'inline',
  error,
  hint,
  id,
  className,
  ...props
}: SelectProps) => {
  const generatedId = useId()
  const selectId = id ?? generatedId
  const errorId = `${selectId}-error`
  const hintId = `${selectId}-hint`
  const stacked = layout === 'stacked'
  const describedBy = [error && errorId, hint && hintId].filter(Boolean).join(' ') || undefined

  return (
    <div className={cn('flex', stacked ? 'flex-col gap-1.5' : 'items-center gap-2', className)}>
      <label
        htmlFor={selectId}
        className={cn(
          'shrink-0 text-sm',
          stacked ? 'font-medium' : 'text-muted-foreground',
          hideLabel && 'sr-only',
        )}
      >
        {label}
      </label>
      <div className="relative min-w-0 flex-1">
        <select
          id={selectId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            'h-10 w-full min-w-0 appearance-none rounded-control border border-input bg-surface pr-9 pl-3 text-sm text-foreground',
            error && 'border-danger',
          )}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <LuChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
        />
      </div>
      {stacked && hint && !error && (
        <p id={hintId} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {stacked && error && (
        <p id={errorId} className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
