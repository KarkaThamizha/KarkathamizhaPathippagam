import type { RangeSliderProps } from '@/types'
import { cn } from '@/utils/cn'

// Two native range inputs stacked on one track. Native inputs give keyboard, touch and
// screen-reader support for free; only the thumbs receive pointer events.
const thumbClasses =
  'pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent focus-visible:outline-none ' +
  '[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:cursor-grab [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-pill [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:bg-surface [&::-webkit-slider-thumb]:shadow-card ' +
  '[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:cursor-grab [&::-moz-range-thumb]:rounded-pill [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-primary [&::-moz-range-thumb]:bg-surface ' +
  'focus-visible:[&::-webkit-slider-thumb]:outline-2 focus-visible:[&::-webkit-slider-thumb]:outline-offset-2 focus-visible:[&::-webkit-slider-thumb]:outline-ring ' +
  'focus-visible:[&::-moz-range-thumb]:outline-2 focus-visible:[&::-moz-range-thumb]:outline-offset-2 focus-visible:[&::-moz-range-thumb]:outline-ring'

export const RangeSlider = ({
  min,
  max,
  step = 1,
  value,
  onChange,
  onCommit,
  labels,
  formatValue = String,
  className,
}: RangeSliderProps) => {
  const [low, high] = value
  const span = max - min || 1
  const lowPercent = ((low - min) / span) * 100
  const highPercent = ((high - min) / span) * 100

  const commit = () => onCommit?.(value)

  return (
    <div className={cn('relative h-6', className)}>
      <div aria-hidden="true" className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-pill bg-surface-muted" />
      <div
        aria-hidden="true"
        className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-pill bg-primary"
        style={{ left: `${lowPercent}%`, right: `${100 - highPercent}%` }}
      />
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={low}
        aria-label={labels[0]}
        aria-valuetext={formatValue(low)}
        onChange={(event) => onChange([Math.min(Number(event.target.value), high), high])}
        onPointerUp={commit}
        onKeyUp={commit}
        // Keep the low thumb reachable when both thumbs sit at the maximum.
        className={cn(thumbClasses, low > max - span / 10 && 'z-10')}
      />
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={high}
        aria-label={labels[1]}
        aria-valuetext={formatValue(high)}
        onChange={(event) => onChange([low, Math.max(Number(event.target.value), low)])}
        onPointerUp={commit}
        onKeyUp={commit}
        className={thumbClasses}
      />
    </div>
  )
}
