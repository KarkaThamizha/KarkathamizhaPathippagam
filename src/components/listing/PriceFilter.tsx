import { useState } from 'react'
import type { KeyboardEvent } from 'react'
import { RangeSlider } from '@/components/ui'
import { content } from '@/config/content'
import type { PriceFilterProps } from '@/types'
import { formatPrice } from '@/utils/format'

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

/**
 * Slider plus number inputs. Edits are kept as a draft and only applied on release / blur / Enter,
 * so the results don't reload on every pixel. The parent passes a `key` built from the applied
 * values, which resets the draft whenever the URL changes (e.g. "Clear all").
 */
export const PriceFilter = ({ bounds, minPrice, maxPrice, onCommit }: PriceFilterProps) => {
  const [draft, setDraft] = useState<[number, number]>([
    clamp(minPrice ?? bounds.min, bounds.min, bounds.max),
    clamp(maxPrice ?? bounds.max, bounds.min, bounds.max),
  ])

  const commit = ([low, high]: [number, number]) => {
    const lo = clamp(Math.min(low, high), bounds.min, bounds.max)
    const hi = clamp(Math.max(low, high), bounds.min, bounds.max)
    setDraft([lo, hi])
    // Values at the edges mean "no limit", so they stay out of the URL.
    onCommit(lo > bounds.min ? lo : null, hi < bounds.max ? hi : null)
  }

  const commitOnEnter = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') commit(draft)
  }

  if (bounds.max <= bounds.min) {
    return <p className="text-sm text-muted-foreground">{formatPrice(bounds.min)}</p>
  }

  return (
    <div className="flex flex-col gap-4">
      <RangeSlider
        min={bounds.min}
        max={bounds.max}
        value={draft}
        onChange={setDraft}
        onCommit={commit}
        labels={[content.listing.minPriceLabel, content.listing.maxPriceLabel]}
        formatValue={formatPrice}
      />
      <div className="grid grid-cols-2 gap-3">
        {([0, 1] as const).map((index) => (
          <label key={index} className="flex flex-col gap-1 text-xs text-muted-foreground">
            {index === 0 ? content.listing.minPriceLabel : content.listing.maxPriceLabel}
            <input
              type="number"
              inputMode="numeric"
              min={bounds.min}
              max={bounds.max}
              value={draft[index]}
              onChange={(event) => {
                const next: [number, number] = [...draft]
                next[index] = Number(event.target.value)
                setDraft(next)
              }}
              onBlur={() => commit(draft)}
              onKeyDown={commitOnEnter}
              className="h-10 w-full min-w-0 rounded-control border border-input bg-surface px-3 text-sm text-foreground"
            />
          </label>
        ))}
      </div>
    </div>
  )
}
