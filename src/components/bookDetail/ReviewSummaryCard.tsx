import { Rating } from '@/components/ui'
import { content } from '@/config/content'
import type { ReviewSummaryCardProps } from '@/types'

const text = content.bookDetail

/** Average rating and a 5→1 star breakdown with bars. */
export const ReviewSummaryCard = ({ summary }: ReviewSummaryCardProps) => (
  <div className="flex flex-col gap-4 self-start rounded-card border border-border bg-surface p-5 lg:sticky lg:top-4">
    <div className="flex items-center gap-4">
      <p className="font-heading text-5xl leading-none font-bold">{summary.average.toFixed(1)}</p>
      <div className="flex flex-col gap-1">
        <Rating value={summary.average} size="md" />
        <p className="text-sm text-muted-foreground">{text.basedOn(summary.count)}</p>
      </div>
    </div>
    <ul className="flex flex-col gap-1.5">
      {summary.distribution.map(({ stars, count }) => {
        const percent = summary.count ? Math.round((count / summary.count) * 100) : 0
        return (
          <li key={stars} className="flex items-center gap-3 text-sm">
            <span className="sr-only">{text.starsRowLabel(stars, count)}</span>
            <span aria-hidden="true" className="w-12 shrink-0 text-muted-foreground">
              {text.starsRow(stars)}
            </span>
            <span aria-hidden="true" className="h-2 flex-1 overflow-hidden rounded-pill bg-surface-muted">
              <span className="block h-full rounded-pill bg-rating" style={{ width: `${percent}%` }} />
            </span>
            <span aria-hidden="true" className="w-6 shrink-0 text-right text-muted-foreground">
              {count}
            </span>
          </li>
        )
      })}
    </ul>
  </div>
)
