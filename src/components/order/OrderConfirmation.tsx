import { LuBanknote, LuCircleCheck, LuCreditCard, LuPrinter, LuTruck } from 'react-icons/lu'
import { Button, ButtonLink, Container } from '@/components/ui'
import { content } from '@/config/content'
import { paths } from '@/routes/paths'
import type { OrderConfirmationProps } from '@/types'
import { formatDeliveryDate } from '@/utils/delivery'
import { formatDate } from '@/utils/format'
import { AddressBlock } from './AddressBlock'
import { OrderLines } from './OrderLines'
import { OrderTotalsList } from './OrderTotalsList'

const text = content.order

const cardClasses = 'rounded-card border border-border bg-surface p-5'

/** "Thank you" page content for a placed order (replaces order-recieved.html). */
export const OrderConfirmation = ({ order }: OrderConfirmationProps) => {
  const sameBilling = JSON.stringify(order.billingAddress) === JSON.stringify(order.deliveryAddress)

  return (
    <Container className="py-8 md:py-12">
      <div className="mx-auto flex max-w-4xl flex-col gap-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <LuCircleCheck aria-hidden="true" className="size-14 text-success" />
          <h1 className="text-2xl font-bold sm:text-3xl">{text.title}</h1>
          <p className="text-muted-foreground">{text.intro(order.contact.email)}</p>
          <dl className="mt-2 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm">
            <div>
              <dt className="text-muted-foreground">{text.orderNumber}</dt>
              <dd className="font-mono text-base font-semibold">{order.id}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{text.placedOn}</dt>
              <dd className="text-base font-semibold">
                {formatDate(order.createdAt, { dateStyle: 'medium', timeStyle: 'short' })}
              </dd>
            </div>
          </dl>
        </div>

        <div className="grid gap-6 md:grid-cols-[1fr_20rem]">
          <section aria-labelledby="order-items" className={cardClasses}>
            <h2 id="order-items" className="mb-4 text-lg font-semibold">
              {text.itemsTitle}
            </h2>
            <OrderLines lines={order.lines} />
            <div className="mt-4 border-t border-border pt-4">
              <OrderTotalsList totals={order.totals} />
            </div>
          </section>

          <div className="flex flex-col gap-6">
            <section aria-labelledby="order-delivery" className={cardClasses}>
              <h2 id="order-delivery" className="mb-3 flex items-center gap-2 font-semibold">
                <LuTruck aria-hidden="true" className="size-4" />
                {text.deliveryTitle}
              </h2>
              <p className="mb-3 text-sm">
                <span className="font-medium">{text.deliveryMethod[order.deliveryMethod]}</span>
                <br />
                {text.estimated(
                  formatDeliveryDate(order.estimatedDelivery.from),
                  formatDeliveryDate(order.estimatedDelivery.to),
                )}
              </p>
              <AddressBlock
                address={order.deliveryAddress}
                extra={<span className="text-muted-foreground">+91 {order.contact.phone}</span>}
              />
              {!sameBilling && (
                <div className="mt-4 border-t border-border pt-4">
                  <h3 className="mb-2 text-sm font-semibold">{text.billingTitle}</h3>
                  <AddressBlock address={order.billingAddress} />
                </div>
              )}
            </section>

            <section aria-labelledby="order-payment" className={cardClasses}>
              <h2 id="order-payment" className="mb-3 flex items-center gap-2 font-semibold">
                {order.paymentMethod === 'online' ? (
                  <LuCreditCard aria-hidden="true" className="size-4" />
                ) : (
                  <LuBanknote aria-hidden="true" className="size-4" />
                )}
                {text.paymentTitle}
              </h2>
              <p className="text-sm">{order.paymentStatus === 'paid' ? text.paid : text.payOnDelivery}</p>
            </section>
          </div>
        </div>

        <section aria-labelledby="order-next" className={cardClasses}>
          <h2 id="order-next" className="mb-3 font-semibold">
            {text.nextStepsTitle}
          </h2>
          <ol className="list-decimal space-y-1 pl-5 text-sm text-muted-foreground">
            {text.nextSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        <div className="flex flex-wrap justify-center gap-3 print:hidden">
          <ButtonLink to={paths.books}>{text.continueShopping}</ButtonLink>
          <ButtonLink to={paths.orderTracking} variant="outline">
            {text.trackOrder}
          </ButtonLink>
          <Button variant="ghost" onClick={() => window.print()}>
            <LuPrinter aria-hidden="true" className="size-4" />
            {text.printReceipt}
          </Button>
        </div>
      </div>
    </Container>
  )
}
