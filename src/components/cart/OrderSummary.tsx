import { Button, ButtonLink } from '@/components/ui'
import { FREE_SHIPPING_THRESHOLD } from '@/config/commerce'
import { content } from '@/config/content'
import { paths } from '@/routes/paths'
import type { OrderSummaryProps } from '@/types'
import { cn } from '@/utils/cn'
import { formatPrice } from '@/utils/format'

const text = content.cart

export const OrderSummary = ({ totals, coupon, checkoutBlocked }: OrderSummaryProps) => {
  const progress = Math.min(100, ((FREE_SHIPPING_THRESHOLD - totals.freeShippingRemaining) / FREE_SHIPPING_THRESHOLD) * 100)

  const shippingValue =
    totals.shipping === null
      ? text.shippingPending
      : totals.shipping === 0
        ? text.shippingFree
        : formatPrice(totals.shipping)

  return (
    <section aria-labelledby="summary-title" className="flex flex-col gap-4">
      <h2 id="summary-title" className="text-lg font-semibold">
        {text.summaryTitle}
      </h2>

      <dl className="flex flex-col gap-2 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">{text.subtotal(totals.itemCount)}</dt>
          <dd>{formatPrice(totals.subtotal)}</dd>
        </div>
        {coupon && totals.discount > 0 && (
          <div className="flex justify-between gap-4 text-success">
            <dt>{text.discount(coupon.code)}</dt>
            <dd>−{formatPrice(totals.discount)}</dd>
          </div>
        )}
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">{text.shipping}</dt>
          <dd className={cn(totals.shipping === null && 'text-muted-foreground', totals.shipping === 0 && 'text-success')}>
            {shippingValue}
          </dd>
        </div>
        <div className="mt-2 flex justify-between gap-4 border-t border-border pt-3 text-base font-semibold">
          <dt>{text.total}</dt>
          <dd>{formatPrice(totals.total)}</dd>
        </div>
      </dl>
      <p className="-mt-2 text-xs text-muted-foreground">{text.taxNote}</p>

      <div className="flex flex-col gap-1.5">
        <p className="text-sm">
          {totals.freeShippingRemaining > 0
            ? text.freeShippingProgress(formatPrice(totals.freeShippingRemaining))
            : text.freeShippingReached}
        </p>
        <div
          role="progressbar"
          aria-label="Progress towards free shipping"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
          className="h-2 overflow-hidden rounded-pill bg-surface-muted"
        >
          <div className="h-full rounded-pill bg-primary transition-[width]" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {checkoutBlocked ? (
        <>
          <Button size="lg" fullWidth disabled>
            {text.checkout}
          </Button>
          <p className="text-sm text-danger">{text.checkoutBlocked}</p>
        </>
      ) : (
        // TODO(feature): The checkout page is still a placeholder.
        <ButtonLink to={paths.checkout} size="lg" fullWidth>
          {text.checkout}
        </ButtonLink>
      )}
      <ButtonLink to={paths.books} variant="ghost" fullWidth>
        {text.continueShopping}
      </ButtonLink>
    </section>
  )
}
