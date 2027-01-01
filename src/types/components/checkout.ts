import type { ReactNode } from 'react'
import type { CartLineDetail, CartTotals, Coupon } from '../cart'
import type {
  Address,
  AddressKind,
  CheckoutFieldProps,
  CheckoutTextField,
  DeliveryMethod,
  DeliveryOption,
  PaymentMethod,
} from '../checkout'
import type { Order, OrderLine, OrderTotals } from '../order'

export type CheckoutFieldGetter = (path: CheckoutTextField) => CheckoutFieldProps

export interface CheckoutSectionProps {
  /** Step number shown before the title. */
  step: number
  title: string
  children: ReactNode
  /** Extra content on the right of the title, e.g. a "Log in" link. */
  aside?: ReactNode
}

export interface ContactFieldsProps {
  field: CheckoutFieldGetter
}

export interface AddressFieldsProps {
  kind: AddressKind
  field: CheckoutFieldGetter
}

export type DeliveryOptionsStatus = 'needs-pincode' | 'loading' | 'ready' | 'error'

export interface DeliveryMethodFieldsProps {
  options: DeliveryOption[]
  status: DeliveryOptionsStatus
  value: DeliveryMethod
  onChange: (method: DeliveryMethod) => void
}

export interface PaymentMethodFieldsProps {
  value: PaymentMethod
  onChange: (method: PaymentMethod) => void
}

export interface CheckoutSummaryProps {
  lines: CartLineDetail[]
  totals: CartTotals
  coupon: Coupon | null
  /** id of the checkout <form>, so the Place order button can submit it from the sidebar. */
  formId: string
  submitting: boolean
  submittingLabel: string
  error?: string
}

/* Order confirmation */

export interface OrderLinesProps {
  lines: OrderLine[]
}

export interface OrderTotalsListProps {
  totals: OrderTotals
}

export interface AddressBlockProps {
  address: Address
  /** Extra lines under the address, e.g. phone and email. */
  extra?: ReactNode
}

export interface OrderConfirmationProps {
  order: Order
}
