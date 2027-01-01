export interface Review {
  id: string
  bookId: string
  /** Reviewer's display name. */
  author: string
  title: string
  body: string
  /** 1 to 5. */
  rating: number
  /** ISO 8601 date string. */
  createdAt: string
}

export interface RatingBucket {
  stars: number
  count: number
}

export interface ReviewSummary {
  /** Average rating, 0 when there are no reviews. */
  average: number
  count: number
  /** One bucket per star value, 5 down to 1. */
  distribution: RatingBucket[]
}

export interface BookReviews {
  reviews: Review[]
  summary: ReviewSummary
}

/** What the "Write a review" form collects. */
export interface ReviewDraft {
  name: string
  title: string
  body: string
  rating: number | null
}

export type ReviewFormErrors = Partial<Record<keyof ReviewDraft, string>>
