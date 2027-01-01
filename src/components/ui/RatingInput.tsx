import { useId } from 'react'
import { LuStar } from 'react-icons/lu'
import type { RatingInputProps } from '@/types'
import { cn } from '@/utils/cn'

/**
 * Star rating picker. It is a native radio group (arrow keys change the value), with each
 * radio drawn as a star. Stars up to the selected value are filled.
 */
export const RatingInput = ({ label, name, value, onChange, max = 5, error, required = false }: RatingInputProps) => {
  const errorId = useId()

  return (
    <fieldset aria-describedby={error ? errorId : undefined} aria-invalid={error ? true : undefined}>
      <legend className="mb-1.5 text-sm font-medium">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </legend>
      <div className="flex items-center gap-1">
        {Array.from({ length: max }, (_, index) => {
          const stars = index + 1
          const filled = value !== null && stars <= value
          return (
            <label
              key={stars}
              className="grid size-10 cursor-pointer place-items-center rounded-control has-focus-visible:outline-2 has-focus-visible:outline-ring"
            >
              <input
                type="radio"
                name={name}
                value={stars}
                checked={value === stars}
                required={required}
                onChange={() => onChange(stars)}
                className="sr-only"
              />
              <LuStar
                aria-hidden="true"
                className={cn('size-7 transition-colors', filled ? 'fill-current text-rating' : 'text-input')}
              />
              <span className="sr-only">
                {stars} {stars === 1 ? 'star' : 'stars'}
              </span>
            </label>
          )
        })}
      </div>
      {error && (
        <p id={errorId} className="mt-1 text-sm text-danger">
          {error}
        </p>
      )}
    </fieldset>
  )
}
