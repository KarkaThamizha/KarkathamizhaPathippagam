import { useId } from 'react'
import type { InputProps } from '@/types'
import { cn } from '@/utils/cn'

export const Input = ({ label, hideLabel = false, error, hint, prefix, id, className, ...props }: InputProps) => {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const errorId = `${inputId}-error`
  const hintId = `${inputId}-hint`
  const describedBy = [error && errorId, hint && hintId].filter(Boolean).join(' ') || undefined

  const input = (
    <input
      id={inputId}
      aria-invalid={error ? true : undefined}
      aria-describedby={describedBy}
      className={cn(
        'h-10 w-full min-w-0 rounded-control border border-input bg-surface px-3 text-sm text-foreground placeholder:text-muted-foreground',
        prefix && 'rounded-l-none',
        error && 'border-danger',
        className,
      )}
      {...props}
    />
  )

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className={cn('text-sm font-medium', hideLabel && 'sr-only')}>
        {label}
      </label>
      {prefix ? (
        <div className="flex">
          <span
            aria-hidden="true"
            className="inline-flex items-center rounded-l-control border border-r-0 border-input bg-surface-muted px-3 text-sm text-muted-foreground"
          >
            {prefix}
          </span>
          {input}
        </div>
      ) : (
        input
      )}
      {hint && !error && (
        <p id={hintId} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
