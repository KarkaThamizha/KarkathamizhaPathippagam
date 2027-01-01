import { useId, useRef } from 'react'
import type { FormEvent } from 'react'
import { flushSync } from 'react-dom'
import { LuShoppingCart } from 'react-icons/lu'
import { Link, useNavigate } from 'react-router'
import { CartSkeleton } from '@/components/cart'
import {
  AddressFields,
  CheckoutSection,
  CheckoutSummary,
  ContactFields,
  DeliveryMethodFields,
  PaymentMethodFields,
} from '@/components/checkout'
import { PageHeader, Seo } from '@/components/common'
import { Alert, ButtonLink, Checkbox, Container, EmptyState } from '@/components/ui'
import { PINCODE_PATTERN } from '@/config/commerce'
import { content } from '@/config/content'
import { usePlaceOrder } from '@/hooks/queries/useOrders'
import { useCart } from '@/hooks/useCart'
import { useAuth } from '@/hooks/useAuth'
import { useCartSummary } from '@/hooks/useCartSummary'
import { useCheckoutForm } from '@/hooks/useCheckoutForm'
import { paths, toOrder } from '@/routes/paths'
import type { DeliveryOptionsStatus, PlaceOrderInput } from '@/types'
import { clearSavedDetails, saveDetails } from '@/utils/checkoutDetails'
import { deliveryWindow } from '@/utils/delivery'

const text = content.checkout

/** One-page guest checkout: contact, delivery address, delivery method, payment, then Place order. */
export const CheckoutPage = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const cart = useCart()
  const form = useCheckoutForm(cart.pincode, cart.setPincode)
  const { values } = form
  // Shipping is estimated for the delivery PIN typed in the form (saved details may differ from the cart's).
  const pincodeReady = PINCODE_PATTERN.test(values.delivery.pincode)
  const summary = useCartSummary(values.deliveryMethod, pincodeReady ? values.delivery.pincode : null)
  const placeOrder = usePlaceOrder()
  const formId = useId()
  const formRef = useRef<HTMLFormElement>(null)

  const estimate = summary.estimateQuery
  const deliveryStatus: DeliveryOptionsStatus = !pincodeReady
    ? 'needs-pincode'
    : estimate.isError
      ? 'error'
      : estimate.data
        ? 'ready'
        : 'loading'
  const hasVisibleErrors = Object.keys(form.errors).length > 0

  const focusFirstInvalid = () => {
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (placeOrder.isPending) return

    // Render every error first so focus can move to the first invalid field.
    const errors = flushSync(() => form.submitAttempt())
    if (Object.keys(errors).length > 0) {
      focusFirstInvalid()
      return
    }

    const option = summary.deliveryOptions.find((item) => item.method === values.deliveryMethod)
    if (!option || summary.totals.shipping === null) {
      document.getElementById('checkout-delivery-pincode')?.focus()
      return
    }

    if (values.saveDetails) saveDetails(values)
    else clearSavedDetails()

    const input: PlaceOrderInput = {
      contact: { email: values.contact.email.trim(), phone: values.contact.phone },
      deliveryAddress: values.delivery,
      billingAddress: values.billingSameAsDelivery ? values.delivery : values.billing,
      deliveryMethod: values.deliveryMethod,
      paymentMethod: values.paymentMethod,
      lines: summary.details.map((line) => ({
        bookId: line.book.id,
        slug: line.book.slug,
        title: line.book.title,
        authorName: line.book.authorName,
        price: line.book.price,
        quantity: line.purchasableQuantity,
        lineTotal: line.lineTotal,
      })),
      totals: {
        subtotal: summary.totals.subtotal,
        discount: summary.totals.discount,
        couponCode: summary.totals.discount > 0 ? (summary.coupon?.code ?? null) : null,
        shipping: summary.totals.shipping,
        total: summary.totals.total,
      },
      estimatedDelivery: deliveryWindow(option.minDays, option.maxDays),
    }

    placeOrder.mutate(input, {
      onSuccess: (order) => {
        navigate(toOrder(order.id), { replace: true })
        cart.clear()
      },
    })
  }

  const header = (
    <>
      <Seo title={text.title} description={text.seoDescription} path={paths.checkout} noIndex />
      <PageHeader
        title={text.title}
        breadcrumbs={[
          { label: content.listing.breadcrumbHome, to: paths.home },
          { label: text.breadcrumbCart, to: paths.cart },
          { label: text.title },
        ]}
      />
    </>
  )

  // Guards: nothing to buy, still loading, or the cart needs fixing first.
  if (cart.lines.length === 0 && !placeOrder.isPending && !placeOrder.isSuccess) {
    return (
      <>
        {header}
        <Container className="py-10">
          <EmptyState
            icon={LuShoppingCart}
            title={text.emptyTitle}
            description={text.emptyText}
            action={<ButtonLink to={paths.books}>{content.cart.browseBooks}</ButtonLink>}
          />
        </Container>
      </>
    )
  }

  if (summary.books.isPending) {
    return (
      <>
        {header}
        <Container className="py-10">
          <CartSkeleton />
        </Container>
      </>
    )
  }

  if (summary.checkoutBlocked) {
    return (
      <>
        {header}
        <Container className="py-10">
          <Alert
            variant="error"
            title={text.blockedTitle}
            action={<ButtonLink to={paths.cart}>{text.backToCart}</ButtonLink>}
          >
            {text.blockedText}
          </Alert>
        </Container>
      </>
    )
  }

  return (
    <>
      {header}
      <Container className="py-6 md:py-10">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_24rem]">
          <form
            id={formId}
            ref={formRef}
            noValidate
            onSubmit={handleSubmit}
            aria-describedby="checkout-required-note"
            className="flex min-w-0 flex-col gap-6"
          >
            <p id="checkout-required-note" className="text-sm text-muted-foreground">
              {text.guestNote} {text.requiredNote}
            </p>
            {hasVisibleErrors && placeOrder.isIdle && <Alert variant="error" title={text.errorSummary} />}

            <CheckoutSection
              step={1}
              title={text.sections.contact}
              aside={
                !user && (
                  <p className="text-sm text-muted-foreground">
                    {text.loginPrompt}{' '}
                    <Link to={paths.login} state={{ from: paths.checkout }} className="font-medium text-link hover:underline">
                      {text.login}
                    </Link>
                  </p>
                )
              }
            >
              <ContactFields field={form.field} />
            </CheckoutSection>

            <CheckoutSection step={2} title={text.sections.delivery}>
              <AddressFields kind="delivery" field={form.field} />
              <div className="mt-4 flex flex-col gap-4 border-t border-border pt-4">
                <Checkbox
                  label={text.billingSame}
                  checked={values.billingSameAsDelivery}
                  onChange={(event) => form.setValue('billingSameAsDelivery', event.target.checked)}
                />
                {!values.billingSameAsDelivery && (
                  <fieldset className="flex flex-col gap-4">
                    <legend className="mb-3 font-semibold">{text.billingTitle}</legend>
                    <AddressFields kind="billing" field={form.field} />
                  </fieldset>
                )}
              </div>
            </CheckoutSection>

            <CheckoutSection step={3} title={text.sections.deliveryMethod}>
              <DeliveryMethodFields
                options={summary.deliveryOptions}
                status={deliveryStatus}
                value={values.deliveryMethod}
                onChange={(method) => form.setValue('deliveryMethod', method)}
              />
            </CheckoutSection>

            <CheckoutSection step={4} title={text.sections.payment}>
              <PaymentMethodFields
                value={values.paymentMethod}
                onChange={(method) => form.setValue('paymentMethod', method)}
              />
            </CheckoutSection>

            <Checkbox
              label={text.saveDetails}
              checked={values.saveDetails}
              onChange={(event) => form.setValue('saveDetails', event.target.checked)}
            />
          </form>

          <aside className="rounded-card border border-border bg-surface p-5 lg:sticky lg:top-4">
            <CheckoutSummary
              lines={summary.details}
              totals={summary.totals}
              coupon={summary.coupon}
              formId={formId}
              submitting={placeOrder.isPending}
              submittingLabel={values.paymentMethod === 'online' ? text.redirectingToPayment : text.placingOrder}
              error={placeOrder.isError ? text.orderFailed : undefined}
            />
          </aside>
        </div>
      </Container>
    </>
  )
}
