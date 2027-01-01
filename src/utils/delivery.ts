import { addBusinessDays, toIsoDate } from './date'
import { formatDate } from './format'

/** ISO delivery window starting from `from` (defaults to today). */
export const deliveryWindow = (minDays: number, maxDays: number, from = new Date()) => ({
  from: toIsoDate(addBusinessDays(from, minDays)),
  to: toIsoDate(addBusinessDays(from, maxDays)),
})

/** Short date for delivery estimates, e.g. "Mon, 12 Oct". */
export const formatDeliveryDate = (iso: string) =>
  formatDate(`${iso}T00:00:00`, { weekday: 'short', day: 'numeric', month: 'short' })
