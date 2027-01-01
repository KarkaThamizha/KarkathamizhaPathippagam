import { useCallback, useMemo, useState } from 'react'
import { PINCODE_PATTERN } from '@/config/commerce'
import type {
  CheckoutChoiceField,
  CheckoutErrors,
  CheckoutFieldProps,
  CheckoutFormValues,
  CheckoutTextField,
} from '@/types'
import { initialCheckoutValues } from '@/utils/checkoutDetails'
import { validateCheckout } from '@/utils/validateCheckout'

/** Keeps only the characters a field accepts (digits for phone and PIN). */
const sanitize = (path: CheckoutTextField, value: string) => {
  if (path === 'contact.phone') return value.replace(/\D/g, '').slice(0, 10)
  if (path.endsWith('.pincode')) return value.replace(/\D/g, '').slice(0, 6)
  return value
}

const getText = (values: CheckoutFormValues, path: CheckoutTextField) => {
  const [group, key] = path.split('.') as [keyof CheckoutFormValues, string]
  return (values[group] as unknown as Record<string, string>)[key]
}

/**
 * Checkout form state with our own validation (same approach as ReviewForm).
 * Errors show for fields the user has left, and for every field after a submit attempt.
 */
export const useCheckoutForm = (cartPincode: string | null, onDeliveryPincode: (pincode: string) => void) => {
  const [values, setValues] = useState(() => initialCheckoutValues(cartPincode))
  const [touched, setTouched] = useState<ReadonlySet<CheckoutTextField>>(new Set())
  const [submitted, setSubmitted] = useState(false)

  const allErrors = useMemo(() => validateCheckout(values), [values])
  const errors = useMemo(() => {
    if (submitted) return allErrors
    const visible: CheckoutErrors = {}
    for (const key of Object.keys(allErrors) as CheckoutTextField[]) {
      if (touched.has(key)) visible[key] = allErrors[key]
    }
    return visible
  }, [allErrors, submitted, touched])

  const setText = useCallback(
    (path: CheckoutTextField, raw: string) => {
      const value = sanitize(path, raw)
      const [group, key] = path.split('.') as [keyof CheckoutFormValues, string]
      setValues((current) => ({ ...current, [group]: { ...(current[group] as object), [key]: value } }))
      // Keep the cart's shipping estimate in step with the delivery PIN code.
      if (path === 'delivery.pincode' && PINCODE_PATTERN.test(value)) onDeliveryPincode(value)
    },
    [onDeliveryPincode],
  )

  const setValue = useCallback(<K extends CheckoutChoiceField>(key: K, value: CheckoutFormValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }))
  }, [])

  /** Props for a text input or select bound to `path`. */
  const field = (path: CheckoutTextField): CheckoutFieldProps => ({
    id: `checkout-${path.replace('.', '-')}`,
    name: path,
    value: getText(values, path),
    error: errors[path],
    onChange: (event) => setText(path, event.target.value),
    onBlur: () =>
      setTouched((current) => {
        if (current.has(path)) return current
        const next = new Set(current)
        next.add(path)
        return next
      }),
  })

  /** Call on submit: shows every error and returns them. */
  const submitAttempt = useCallback(() => {
    setSubmitted(true)
    return allErrors
  }, [allErrors])

  return { values, errors, field, setValue, submitAttempt }
}
