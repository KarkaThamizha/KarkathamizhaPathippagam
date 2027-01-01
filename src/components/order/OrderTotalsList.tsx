import { content } from '@/config/content'
import type { OrderTotalsListProps } from '@/types'
import { formatPrice } from '@/utils/format'

const text = content.order

export const OrderTotalsList = ({ totals }: OrderTotalsListProps) => (
  <dl className="flex flex-col gap-2 text-sm">
    <div className="flex justify-between gap-4">
      <dt className="text-muted-foreground">{text.subtotal}</dt>
      <dd>{formatPrice(totals.subtotal)}</dd>
    </div>
    {totals.discount > 0 && totals.couponCode && (
      <div className="flex justify-between gap-4 text-success">
        <dt>{text.discount(totals.couponCode)}</dt>
        <dd>−{formatPrice(totals.discount)}</dd>
      </div>
    )}
    <div className="flex justify-between gap-4">
      <dt className="text-muted-foreground">{text.shipping}</dt>
      <dd className={totals.shipping === 0 ? 'text-success' : undefined}>
        {totals.shipping === 0 ? text.free : formatPrice(totals.shipping)}
      </dd>
    </div>
    <div className="mt-1 flex justify-between gap-4 border-t border-border pt-3 text-base font-semibold">
      <dt>{text.total}</dt>
      <dd>{formatPrice(totals.total)}</dd>
    </div>
  </dl>
)
