import { useState } from 'react'
import type { FormEvent } from 'react'
import { LuTruck } from 'react-icons/lu'
import { Button, Input } from '@/components/ui'
import { PINCODE_PATTERN } from '@/config/commerce'
import { content } from '@/config/content'
import { useShippingEstimate } from '@/hooks/queries/useShippingEstimate'
import { useCart } from '@/hooks/useCart'

const text = content.cart.shippingEstimate

/** PIN code → delivery time and charge (replaces the template's country/state/zip quote form). */
export const ShippingEstimator = () => {
  const { pincode, setPincode } = useCart()
  const estimate = useShippingEstimate(pincode)
  const [editing, setEditing] = useState(pincode === null)
  const [value, setValue] = useState(pincode ?? '')
  const [error, setError] = useState<string | undefined>()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = value.trim()
    if (!PINCODE_PATTERN.test(trimmed)) {
      setError(text.invalid)
      return
    }
    setError(undefined)
    setPincode(trimmed)
    setEditing(false)
  }

  const showForm = editing || pincode === null || estimate.isError

  return (
    <section aria-labelledby="shipping-title" className="flex flex-col gap-3">
      <h2 id="shipping-title" className="flex items-center gap-2 font-semibold">
        <LuTruck aria-hidden="true" className="size-4" />
        {text.title}
      </h2>

      {showForm ? (
        <form noValidate onSubmit={handleSubmit} className="flex items-start gap-2">
          <div className="min-w-0 flex-1">
            <Input
              label={text.label}
              hideLabel
              placeholder={text.placeholder}
              inputMode="numeric"
              autoComplete="postal-code"
              maxLength={6}
              value={value}
              onChange={(event) => {
                setValue(event.target.value.replace(/\D/g, ''))
                setError(undefined)
              }}
              error={error ?? (estimate.isError && !editing ? text.failed : undefined)}
            />
          </div>
          <Button type="submit" variant="outline" disabled={estimate.isFetching}>
            {estimate.isFetching ? text.checking : text.check}
          </Button>
        </form>
      ) : (
        <div className="flex items-start justify-between gap-3 text-sm">
          <p role="status" aria-busy={estimate.isPending} className="min-w-0 text-muted-foreground">
            {estimate.data ? text.result(estimate.data.pincode, estimate.data.minDays, estimate.data.maxDays) : text.checking}
          </p>
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="shrink-0 font-semibold text-link underline-offset-4 hover:underline"
          >
            {text.change}
          </button>
        </div>
      )}
    </section>
  )
}
