import { useMutation, useQuery } from '@tanstack/react-query'
import { reviewService } from '@/services/reviewService'
import type { ReviewDraft } from '@/types'
import { queryKeys } from './queryKeys'

export const useBookReviews = (bookId: string) =>
  useQuery({
    queryKey: queryKeys.reviews.forBook(bookId),
    queryFn: () => reviewService.getForBook(bookId),
  })

/** Reviews are moderated, so a successful submit does not change the list (no invalidation yet). */
export const useSubmitReview = (bookId: string) =>
  useMutation({
    mutationFn: (draft: ReviewDraft) => reviewService.submit(bookId, draft),
  })
