import { LuStar } from 'react-icons/lu'
import type { RatingProps, RatingSize } from '@/types'
import { cn } from '@/utils/cn'

const starSizes: Record<RatingSize, string> = {
  sm: 'size-3.5',
  md: 'size-4.5',
}

export const Rating = ({ value, max = 5, size = 'sm', className }: RatingProps) => {
  const rounded = Math.round(value * 2) / 2

  return (
    <span
      role="img"
      aria-label={`Rated ${rounded} out of ${max}`}
      className={cn('inline-flex items-center gap-0.5', className)}
    >
      {Array.from({ length: max }, (_, index) => {
        const fill = Math.min(Math.max(rounded - index, 0), 1)
        return (
          <span key={index} aria-hidden="true" className="relative inline-flex">
            <LuStar className={cn(starSizes[size], 'text-border')} />
            {fill > 0 && (
              <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <LuStar className={cn(starSizes[size], 'fill-current text-rating')} />
              </span>
            )}
          </span>
        )
      })}
    </span>
  )
}
