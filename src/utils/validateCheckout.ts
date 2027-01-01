import { MOBILE_PATTERN, PINCODE_PATTERN } from '@/config/commerce'
import { content } from '@/config/content'
import { indianStates } from '@/config/indianStates'
import type { Address, AddressKind, CheckoutErrors, CheckoutFormValues } from '@/types'

const messages = content.checkout.errors

// Simple, permissive check; the real confirmation is the email the customer receives.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const validateAddress = (address: Address, kind: AddressKind, errors: CheckoutErrors) => {
  if (!address.fullName.trim()) errors[`${kind}.fullName`] = messages.fullName
  if (!address.line1.trim()) errors[`${kind}.line1`] = messages.line1
  if (!address.city.trim()) errors[`${kind}.city`] = messages.city
  if (!indianStates.some((state) => state.name === address.state)) errors[`${kind}.state`] = messages.state
  if (!PINCODE_PATTERN.test(address.pincode.trim())) errors[`${kind}.pincode`] = messages.pincode
}

/** Returns an error message per invalid field; an empty object means the form can be submitted. */
export const validateCheckout = (values: CheckoutFormValues): CheckoutErrors => {
  const errors: CheckoutErrors = {}
  const email = values.contact.email.trim()
  const phone = values.contact.phone.replace(/\s/g, '')

  if (!email) errors['contact.email'] = messages.emailRequired
  else if (!EMAIL_PATTERN.test(email)) errors['contact.email'] = messages.emailInvalid

  if (!MOBILE_PATTERN.test(phone)) errors['contact.phone'] = messages.phone

  validateAddress(values.delivery, 'delivery', errors)
  if (!values.billingSameAsDelivery) validateAddress(values.billing, 'billing', errors)

  return errors
}
