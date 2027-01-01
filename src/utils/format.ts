import { site } from '@/config/site'

const priceFormatter = new Intl.NumberFormat(site.locale, {
  style: 'currency',
  currency: site.currency,
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
})

export const formatPrice = (amount: number) => priceFormatter.format(amount)

export const formatDate = (iso: string, options: Intl.DateTimeFormatOptions = { dateStyle: 'medium' }) =>
  new Intl.DateTimeFormat(site.locale, options).format(new Date(iso))
