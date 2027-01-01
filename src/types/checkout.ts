export type DeliveryMethod = 'standard' | 'express'

export type PaymentMethod = 'online' | 'cod'

/** Indian postal address. */
export interface Address {
  fullName: string
  line1: string
  /** Optional. */
  line2: string
  /** Optional, e.g. "Near bus stand". */
  landmark: string
  city: string
  /** Name of the Indian state or union territory. */
  state: string
  pincode: string
}

export type AddressField = keyof Address

export type AddressKind = 'delivery' | 'billing'

export interface CheckoutContact {
  email: string
  /** 10-digit Indian mobile number, without +91. */
  phone: string
}

export interface CheckoutFormValues {
  contact: CheckoutContact
  delivery: Address
  billingSameAsDelivery: boolean
  billing: Address
  deliveryMethod: DeliveryMethod
  paymentMethod: PaymentMethod
  /** Remember contact and addresses in this browser for next time. */
  saveDetails: boolean
}

/** Every text field in the checkout form, addressed by path. */
export type CheckoutTextField = `contact.${keyof CheckoutContact}` | `${AddressKind}.${AddressField}`

export type CheckoutErrors = Partial<Record<CheckoutTextField, string>>

/** Non-text checkout fields (checkboxes and radio groups). */
export type CheckoutChoiceField = 'billingSameAsDelivery' | 'deliveryMethod' | 'paymentMethod' | 'saveDetails'

/** What "Save my details" stores. Never payment data. */
export type SavedCheckoutDetails = Pick<CheckoutFormValues, 'contact' | 'delivery' | 'billingSameAsDelivery' | 'billing'>

/** A delivery choice with its price and timing for the current cart and PIN code. */
export interface DeliveryOption {
  method: DeliveryMethod
  charge: number
  minDays: number
  maxDays: number
}

export interface IndianState {
  code: string
  name: string
}

/** Props helper returned by useCheckoutForm for text inputs. */
export interface CheckoutFieldProps {
  id: string
  name: string
  value: string
  error?: string
  onChange: (event: { target: { value: string } }) => void
  onBlur: () => void
}
