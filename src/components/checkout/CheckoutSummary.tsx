import { LuLock } from 'react-icons/lu'
import { Link } from 'react-router'
import { BookCover } from '@/components/book'
import { Alert, Button } from '@/components/ui'
import { content } from '@/config/content'
import { paths } from '@/routes/paths'
import type { CheckoutSummaryProps } from '@/types'
import { cn } from '@/utils/cn'
import { formatPrice } from '@/utils/format'

const cartText = content.cart
const text = content.checkout

/** Sidebar with the items, totals and the Place order button (submits the form via `form` attribute). */
export const CheckoutSummary = ({
  lines,
  totals,
  coupon,
  formId,
  submitting,
  submittingLabel,
  error,
}: CheckoutSummaryProps) => (
  <section aria-labelledby="checkout-summary-title" className="flex flex-col gap-4">
    <div className="flex items-center justify-between gap-3">
      <h2 id="checkout-summary-title" className="text-lg font-semibold">
        {text.summaryTitle}
      </h2>
      <Link to={paths.cart} className="text-sm font-medium text-link hover:underline">
        {text.editCart}
      </Link>
    </div>

    <ul className="flex flex-col gap-3">
      {lines.map((line) => (
        <li key={line.book.id} className="flex items-center gap-3">
          <div className="relative w-12 shrink-0">
            <BookCover book={line.book} decorative />
            <span
              aria-hidden="true"
              className="absolute -top-2 -right-2 grid min-w-5 place-items-center rounded-pill bg-inverse px-1 text-[0.6875rem] leading-5 font-semibold text-inverse-foreground"
            >
              {line.purchasableQuantity}
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="line-clamp-2 text-sm font-medium">{line.book.title}</p>
            <p className="text-xs text-muted-foreground">{content.order.qty(line.purchasableQuantity)}</p>
          </div>
          <p className="text-sm font-medium">{formatPrice(line.lineTotal)}</p>
        </li>
      ))}
    </ul>

    <dl className="flex flex-col gap-2 border-t border-border pt-4 text-sm">
      <div className="flex justify-between gap-4">
        <dt className="text-muted-foreground">{cartText.subtotal(totals.itemCount)}</dt>
        <dd>{formatPrice(totals.subtotal)}</dd>
      </div>
      {coupon && totals.discount > 0 && (
        <div className="flex justify-between gap-4 text-success">
          <dt>{cartText.discount(coupon.code)}</dt>
          <dd>−{formatPrice(totals.discount)}</dd>
        </div>
      )}
      <div className="flex justify-between gap-4">
        <dt className="text-muted-foreground">{cartText.shipping}</dt>
        <dd className={cn(totals.shipping === 0 && 'text-success', totals.shipping === null && 'text-muted-foreground')}>
          {totals.shipping === null
            ? cartText.shippingPending
            : totals.shipping === 0
              ? cartText.shippingFree
              : formatPrice(totals.shipping)}
        </dd>
      </div>
      <div className="mt-2 flex justify-between gap-4 border-t border-border pt-3 text-base font-semibold">
        <dt>{cartText.total}</dt>
        <dd>{formatPrice(totals.total)}</dd>
      </div>
    </dl>
    <p className="-mt-2 text-xs text-muted-foreground">{cartText.taxNote}</p>

    {error && <Alert variant="error" title={error} />}

    <Button type="submit" form={formId} size="lg" fullWidth disabled={submitting}>
      <LuLock aria-hidden="true" className="size-4" />
      {submitting ? submittingLabel : text.placeOrder(formatPrice(totals.total))}
    </Button>
  </section>
)
