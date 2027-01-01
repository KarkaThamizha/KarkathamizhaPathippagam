import { LuBanknote, LuCreditCard, LuLock } from 'react-icons/lu'
import { RadioCard } from '@/components/ui'
import { content } from '@/config/content'
import type { PaymentMethodFieldsProps } from '@/types'

const text = content.checkout.payment

/**
 * Payment choice only; no card fields. Online payment hands over to a gateway.
 * TODO(api): Create the gateway order (e.g. Razorpay) and open its checkout on "Place order".
 */
export const PaymentMethodFields = ({ value, onChange }: PaymentMethodFieldsProps) => (
  <fieldset className="grid gap-3">
    <legend className="sr-only">{content.checkout.sections.payment}</legend>
    <RadioCard
      name="paymentMethod"
      value="online"
      checked={value === 'online'}
      onChange={() => onChange('online')}
      icon={LuCreditCard}
      title={text.online}
      description={text.onlineDescription}
    />
    <RadioCard
      name="paymentMethod"
      value="cod"
      checked={value === 'cod'}
      onChange={() => onChange('cod')}
      icon={LuBanknote}
      title={text.cod}
      description={text.codDescription}
    />
    {value === 'online' && (
      <p className="flex items-start gap-2 text-xs text-muted-foreground">
        <LuLock aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
        {text.secureNote}
      </p>
    )}
  </fieldset>
)
