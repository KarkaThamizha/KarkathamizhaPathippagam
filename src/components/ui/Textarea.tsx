import { useId } from 'react'
import type { TextareaProps } from '@/types'
import { cn } from '@/utils/cn'

export const Textarea = ({ label, hideLabel = false, error, id, className, rows = 5, ...props }: TextareaProps) => {
  const generatedId = useId()
  const textareaId = id ?? generatedId
  const errorId = `${textareaId}-error`

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={textareaId} className={cn('text-sm font-medium', hideLabel && 'sr-only')}>
        {label}
      </label>
      <textarea
        id={textareaId}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'w-full min-w-0 rounded-control border border-input bg-surface px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground',
          error && 'border-danger',
          className,
        )}
        {...props}
      />
      {error && (
        <p id={errorId} className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  )
}
