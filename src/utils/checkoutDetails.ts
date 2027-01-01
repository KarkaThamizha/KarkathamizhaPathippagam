import type { Address, CheckoutFormValues, SavedCheckoutDetails } from '@/types'
import { storage, storageKeys } from './storage'

export const emptyAddress: Address = {
  fullName: '',
  line1: '',
  line2: '',
  landmark: '',
  city: '',
  state: '',
  pincode: '',
}

const toText = (value: unknown) => (typeof value === 'string' ? value : '')

const parseAddress = (value: unknown): Address => {
  const raw = (typeof value === 'object' && value !== null ? value : {}) as Partial<Record<keyof Address, unknown>>
  return {
    fullName: toText(raw.fullName),
    line1: toText(raw.line1),
    line2: toText(raw.line2),
    landmark: toText(raw.landmark),
    city: toText(raw.city),
    state: toText(raw.state),
    pincode: toText(raw.pincode),
  }
}

/** Saved contact + addresses from a previous checkout, validated field by field. */
export const loadSavedDetails = (): SavedCheckoutDetails | null => {
  const stored = storage.getJSON<Partial<Record<keyof SavedCheckoutDetails, unknown>>>(storageKeys.checkoutDetails)
  if (!stored || typeof stored !== 'object') return null
  const contact = (stored.contact ?? {}) as Partial<Record<'email' | 'phone', unknown>>
  return {
    contact: { email: toText(contact.email), phone: toText(contact.phone) },
    delivery: parseAddress(stored.delivery),
    billingSameAsDelivery: stored.billingSameAsDelivery !== false,
    billing: parseAddress(stored.billing),
  }
}

export const saveDetails = (values: CheckoutFormValues) => {
  const details: SavedCheckoutDetails = {
    contact: values.contact,
    delivery: values.delivery,
    billingSameAsDelivery: values.billingSameAsDelivery,
    billing: values.billing,
  }
  storage.setJSON(storageKeys.checkoutDetails, details)
}

export const clearSavedDetails = () => storage.remove(storageKeys.checkoutDetails)

/** Starting values: saved details if any, with the delivery PIN taken from the cart when empty. */
export const initialCheckoutValues = (cartPincode: string | null): CheckoutFormValues => {
  const saved = loadSavedDetails()
  const delivery = saved?.delivery ?? emptyAddress
  return {
    contact: saved?.contact ?? { email: '', phone: '' },
    delivery: { ...delivery, pincode: delivery.pincode || (cartPincode ?? '') },
    billingSameAsDelivery: saved?.billingSameAsDelivery ?? true,
    billing: saved?.billing ?? emptyAddress,
    deliveryMethod: 'standard',
    paymentMethod: 'online',
    saveDetails: true,
  }
}
