import { useState } from 'react'
import type { FormEvent } from 'react'
import { LuTicket } from 'react-icons/lu'
import { Button, Input } from '@/components/ui'
import { content } from '@/config/content'
import { useValidateCoupon } from '@/hooks/queries/useValidateCoupon'
import { useCart } from '@/hooks/useCart'
import type { CouponFormProps } from '@/types'
import { formatPrice } from '@/utils/format'

const text = content.cart.coupon

export const CouponForm = ({ subtotal, appliedCoupon, belowMinimum }: CouponFormProps) => {
  const { applyCoupon, removeCoupon } = useCart()
  const validate = useValidateCoupon()
  const [code, setCode] = useState('')
  const [error, setError] = useState<string | undefined>()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = code.trim()
    if (!trimmed) {
      setError(text.empty)
      return
    }
    validate.mutate(trimmed, {
      onSuccess: (coupon) => {
        if (!coupon) {
          setError(text.invalid)
        } else if (subtotal < coupon.minSubtotal) {
          setError(text.minimum(formatPrice(coupon.minSubtotal)))
        } else {
          setError(undefined)
          setCode('')
          applyCoupon(coupon.code)
        }
      },
      onError: () => setError(text.invalid),
    })
  }

  return (
    <section aria-labelledby="coupon-title" className="flex flex-col gap-3">
      <h2 id="coupon-title" className="flex items-center gap-2 font-semibold">
        <LuTicket aria-hidden="true" className="size-4" />
        {text.title}
      </h2>

      {appliedCoupon ? (
        <div className="flex flex-col gap-2">
          <div className="flex items-start justify-between gap-3 rounded-control bg-secondary px-3 py-2 text-sm text-secondary-foreground">
            <p role="status" className="min-w-0">
              {belowMinimum
                ? text.saved(appliedCoupon.code, appliedCoupon.description)
                : text.applied(appliedCoupon.code, appliedCoupon.description)}
            </p>
            <button type="button" onClick={removeCoupon} className="shrink-0 font-semibold underline-offset-4 hover:underline">
              {text.remove}
            </button>
          </div>
          {belowMinimum && (
            <p className="text-sm text-danger">
              {text.belowMinimum(appliedCoupon.code, formatPrice(appliedCoupon.minSubtotal))}
            </p>
          )}
        </div>
      ) : (
        <form noValidate onSubmit={handleSubmit} className="flex items-start gap-2">
          <div className="min-w-0 flex-1">
            <Input
              label={text.label}
              hideLabel
              placeholder={text.placeholder}
              autoCapitalize="characters"
              autoComplete="off"
              value={code}
              onChange={(event) => {
                setCode(event.target.value)
                setError(undefined)
              }}
              error={error}
            />
          </div>
          <Button type="submit" variant="outline" disabled={validate.isPending}>
            {validate.isPending ? text.applying : text.apply}
          </Button>
        </form>
      )}
    </section>
  )
}
