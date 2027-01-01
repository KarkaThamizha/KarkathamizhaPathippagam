import { LuMessageSquare } from 'react-icons/lu'
import { EmptyState } from '@/components/ui'
import { content } from '@/config/content'
import type { ReviewListProps } from '@/types'
import { ReviewCard } from './ReviewCard'

const text = content.bookDetail

export const ReviewList = ({ reviews }: ReviewListProps) =>
  reviews.length === 0 ? (
    <EmptyState icon={LuMessageSquare} title={text.noReviewsYet} description={text.noReviewsText} />
  ) : (
    <ul className="divide-y divide-border">
      {reviews.map((review) => (
        <li key={review.id} className="py-5 first:pt-0 last:pb-0">
          <ReviewCard review={review} />
        </li>
      ))}
    </ul>
  )
