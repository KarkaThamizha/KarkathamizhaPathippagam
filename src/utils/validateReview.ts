import { content } from '@/config/content'
import type { ReviewDraft, ReviewFormErrors } from '@/types'

const messages = content.bookDetail.reviewForm.errors

export const REVIEW_LIMITS = {
  name: 60,
  title: 100,
  bodyMin: 20,
  bodyMax: 2000,
} as const

/** Returns an error message per invalid field; an empty object means the draft is valid. */
export const validateReview = (draft: ReviewDraft): ReviewFormErrors => {
  const errors: ReviewFormErrors = {}
  const name = draft.name.trim()
  const title = draft.title.trim()
  const body = draft.body.trim()

  if (!name) errors.name = messages.nameRequired
  else if (name.length > REVIEW_LIMITS.name) errors.name = messages.tooLong(REVIEW_LIMITS.name)

  if (!title) errors.title = messages.titleRequired
  else if (title.length > REVIEW_LIMITS.title) errors.title = messages.tooLong(REVIEW_LIMITS.title)

  if (!body) errors.body = messages.bodyRequired
  else if (body.length < REVIEW_LIMITS.bodyMin) errors.body = messages.bodyTooShort(REVIEW_LIMITS.bodyMin)
  else if (body.length > REVIEW_LIMITS.bodyMax) errors.body = messages.tooLong(REVIEW_LIMITS.bodyMax)

  if (draft.rating === null) errors.rating = messages.ratingRequired

  return errors
}
