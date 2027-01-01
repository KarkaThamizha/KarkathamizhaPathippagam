import { reviews } from '@/data/reviews'
import type { BookReviews, Review, ReviewDraft, ReviewSummary } from '@/types'
import { mockResponse } from './mockDelay'

const summarize = (list: Review[]): ReviewSummary => {
  const count = list.length
  const total = list.reduce((sum, review) => sum + review.rating, 0)
  return {
    average: count ? Math.round((total / count) * 10) / 10 : 0,
    count,
    distribution: [5, 4, 3, 2, 1].map((stars) => ({
      stars,
      count: list.filter((review) => review.rating === stars).length,
    })),
  }
}

// TODO(api): Replace with GET /books/:id/reviews and POST /books/:id/reviews.
export const reviewService = {
  getForBook: (bookId: string): Promise<BookReviews> => {
    const list = reviews
      .filter((review) => review.bookId === bookId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    return mockResponse({ reviews: list, summary: summarize(list) })
  },

  /** Mock submit: resolves after a short delay. Reviews are moderated, so nothing appears immediately. */
  submit: (bookId: string, draft: ReviewDraft): Promise<void> => {
    void bookId
    void draft
    return mockResponse(undefined, 600)
  },
}
