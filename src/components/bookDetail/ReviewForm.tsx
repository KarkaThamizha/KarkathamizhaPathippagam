import { useId, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { flushSync } from 'react-dom'
import { LuCircleCheck } from 'react-icons/lu'
import { Alert, Button, Input, RatingInput, Textarea } from '@/components/ui'
import { content } from '@/config/content'
import { useSubmitReview } from '@/hooks/queries/useBookReviews'
import type { ReviewDraft, ReviewFormProps } from '@/types'
import { REVIEW_LIMITS, validateReview } from '@/utils/validateReview'

const text = content.bookDetail.reviewForm

const emptyDraft: ReviewDraft = { name: '', title: '', body: '', rating: null }

/**
 * "Write your own review". Validates on submit, then re-validates as the user fixes fields.
 * TODO(api): Submits to a mock service; reviews are moderated so nothing is added to the list.
 */
export const ReviewForm = ({ bookId, bookTitle }: ReviewFormProps) => {
  const [draft, setDraft] = useState<ReviewDraft>(emptyDraft)
  const [showErrors, setShowErrors] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const ratingName = useId()
  const submitReview = useSubmitReview(bookId)

  // Errors are derived from the draft, so they update as the user types once shown.
  const errors = showErrors ? validateReview(draft) : {}
  const hasErrors = Object.keys(errors).length > 0

  const setField = <K extends keyof ReviewDraft>(key: K, value: ReviewDraft[K]) =>
    setDraft((current) => ({ ...current, [key]: value }))

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const found = validateReview(draft)
    if (Object.keys(found).length > 0) {
      // Render the errors synchronously so focus can move to the first invalid field right away.
      flushSync(() => setShowErrors(true))
      const invalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')
      // The rating group is a fieldset, which can't take focus; focus its first star instead.
      const target = invalid?.matches('fieldset') ? invalid.querySelector<HTMLElement>('input') : invalid
      target?.focus()
      return
    }
    submitReview.mutate(draft, {
      onSuccess: () => {
        setDraft(emptyDraft)
        setShowErrors(false)
      },
    })
  }

  if (submitReview.isSuccess) {
    return (
      <div role="status" className="flex flex-col items-start gap-3 rounded-card border border-border bg-surface p-5">
        <p className="flex items-center gap-2 font-medium">
          <LuCircleCheck aria-hidden="true" className="size-5 text-success" />
          {text.success}
        </p>
        <Button variant="outline" onClick={() => submitReview.reset()}>
          {text.writeAnother}
        </Button>
      </div>
    )
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby="review-form-title"
      className="flex flex-col gap-4 rounded-card border border-border bg-surface p-5"
    >
      <div>
        <h3 id="review-form-title" className="text-lg font-semibold">
          {text.title}
        </h3>
        <p className="text-sm text-muted-foreground">{text.intro(bookTitle)}</p>
        <p className="mt-1 text-xs text-muted-foreground">{text.required}</p>
      </div>

      {hasErrors && <Alert variant="error" title={text.errorSummary} />}
      {submitReview.isError && <Alert variant="error" title={text.failed} />}

      <RatingInput
        label={text.rating}
        name={ratingName}
        value={draft.rating}
        onChange={(rating) => setField('rating', rating)}
        error={errors.rating}
        required
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label={`${text.name} *`}
          name="name"
          autoComplete="name"
          required
          maxLength={REVIEW_LIMITS.name}
          value={draft.name}
          onChange={(event) => setField('name', event.target.value)}
          error={errors.name}
        />
        <Input
          label={`${text.reviewTitle} *`}
          name="title"
          required
          maxLength={REVIEW_LIMITS.title}
          value={draft.title}
          onChange={(event) => setField('title', event.target.value)}
          error={errors.title}
        />
      </div>
      <Textarea
        label={`${text.body} *`}
        name="body"
        required
        maxLength={REVIEW_LIMITS.bodyMax}
        value={draft.body}
        onChange={(event) => setField('body', event.target.value)}
        error={errors.body}
      />
      <Button type="submit" disabled={submitReview.isPending} className="self-start">
        {submitReview.isPending ? text.submitting : text.submit}
      </Button>
    </form>
  )
}
