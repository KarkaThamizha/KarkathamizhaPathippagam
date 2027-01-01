import { useId, useState } from 'react'
import { LuMinus, LuPlus } from 'react-icons/lu'
import type { QuantityInputProps } from '@/types'
import { cn } from '@/utils/cn'

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

/** Number stepper with − / + buttons. Typing is allowed; the value is clamped on blur. */
export const QuantityInput = ({
  label,
  value,
  onChange,
  min = 1,
  max,
  disabled = false,
  decreaseLabel = 'Decrease quantity',
  increaseLabel = 'Increase quantity',
  className,
}: QuantityInputProps) => {
  const id = useId()
  // While typing, the field may briefly hold an empty or out-of-range value.
  const [draft, setDraft] = useState<string | null>(null)

  const commit = (next: number) => {
    setDraft(null)
    onChange(clamp(Number.isFinite(next) ? Math.round(next) : min, min, max))
  }

  const buttonClasses =
    'grid size-10 place-items-center text-foreground hover:bg-surface-muted disabled:pointer-events-none disabled:opacity-40'

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <div className="inline-flex w-fit items-center rounded-control border border-input bg-surface">
        <button
          type="button"
          aria-label={decreaseLabel}
          aria-controls={id}
          disabled={disabled || value <= min}
          onClick={() => commit(value - 1)}
          className={buttonClasses}
        >
          <LuMinus aria-hidden="true" className="size-4" />
        </button>
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          disabled={disabled}
          value={draft ?? value}
          onChange={(event) => setDraft(event.target.value)}
          onBlur={() => commit(Number(draft ?? value))}
          className="h-10 w-12 [appearance:textfield] border-x border-input bg-transparent text-center text-sm [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
        <button
          type="button"
          aria-label={increaseLabel}
          aria-controls={id}
          disabled={disabled || value >= max}
          onClick={() => commit(value + 1)}
          className={buttonClasses}
        >
          <LuPlus aria-hidden="true" className="size-4" />
        </button>
      </div>
    </div>
  )
}
