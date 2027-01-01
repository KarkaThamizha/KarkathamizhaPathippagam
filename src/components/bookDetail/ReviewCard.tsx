import { Rating } from '@/components/ui'
import type { ReviewCardProps } from '@/types'
import { formatDate } from '@/utils/format'

export const ReviewCard = ({ review }: ReviewCardProps) => (
  <article className="flex flex-col gap-2">
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <Rating value={review.rating} />
      <h3 className="font-semibold break-words">{review.title}</h3>
    </div>
    <p className="text-sm leading-relaxed break-words">{review.body}</p>
    <p className="text-xs text-muted-foreground">
      {review.author} · <time dateTime={review.createdAt}>{formatDate(review.createdAt)}</time>
    </p>
  </article>
)
