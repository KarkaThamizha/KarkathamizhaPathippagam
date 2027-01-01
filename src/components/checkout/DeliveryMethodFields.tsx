import { LuTruck, LuZap } from 'react-icons/lu'
import { RadioCard, Skeleton } from '@/components/ui'
import { content } from '@/config/content'
import type { DeliveryMethodFieldsProps } from '@/types'
import { deliveryWindow, formatDeliveryDate } from '@/utils/delivery'
import { formatPrice } from '@/utils/format'

const text = content.checkout.delivery

export const DeliveryMethodFields = ({ options, status, value, onChange }: DeliveryMethodFieldsProps) => {
  if (status === 'needs-pincode' || status === 'error') {
    return <p className="text-sm text-muted-foreground">{text.enterPincode}</p>
  }

  if (status === 'loading') {
    return (
      <div aria-busy="true" className="grid gap-3">
        <span className="sr-only">{text.checking}</span>
        <Skeleton className="h-16 rounded-card" />
        <Skeleton className="h-16 rounded-card" />
      </div>
    )
  }

  return (
    <fieldset className="grid gap-3">
      <legend className="sr-only">{content.checkout.sections.deliveryMethod}</legend>
      {options.map((option) => {
        const dates = deliveryWindow(option.minDays, option.maxDays)
        return (
          <RadioCard
            key={option.method}
            name="deliveryMethod"
            value={option.method}
            checked={value === option.method}
            onChange={() => onChange(option.method)}
            icon={option.method === 'express' ? LuZap : LuTruck}
            title={option.method === 'express' ? text.express : text.standard}
            description={text.arrives(formatDeliveryDate(dates.from), formatDeliveryDate(dates.to))}
            aside={option.charge === 0 ? <span className="text-success">{text.free}</span> : formatPrice(option.charge)}
          />
        )
      })}
    </fieldset>
  )
}
