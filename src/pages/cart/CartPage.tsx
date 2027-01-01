import { LuShoppingCart } from 'react-icons/lu'
import { CartItemList, CartSkeleton, CouponForm, OrderSummary, ShippingEstimator } from '@/components/cart'
import { PageHeader, QueryState, Seo } from '@/components/common'
import { ButtonLink, Container, EmptyState } from '@/components/ui'
import { content } from '@/config/content'
import { useCartSummary } from '@/hooks/useCartSummary'
import { paths } from '@/routes/paths'

const text = content.cart

export const CartPage = () => {
  const { cart, books, details, totals, coupon, checkoutBlocked } = useCartSummary()
  const isEmpty = cart.lines.length === 0 || (books.isSuccess && details.length === 0)
  // Count only books that still exist in the catalogue (stored ids can go stale).
  const knownItemCount = books.data ? details.reduce((sum, line) => sum + line.quantity, 0) : cart.itemCount

  return (
    <>
      <Seo title={text.title} description={text.seoDescription} path={paths.cart} noIndex />
      <PageHeader
        title={text.title}
        description={isEmpty ? undefined : text.itemCount(knownItemCount)}
        breadcrumbs={[{ label: content.listing.breadcrumbHome, to: paths.home }, { label: text.title }]}
      />

      <Container className="py-6 md:py-10">
        {isEmpty ? (
          <EmptyState
            icon={LuShoppingCart}
            title={text.emptyTitle}
            description={text.emptyText}
            action={<ButtonLink to={paths.books}>{text.browseBooks}</ButtonLink>}
          />
        ) : (
          <QueryState query={books} loading={<CartSkeleton />}>
            {() => (
              <div className="grid items-start gap-8 lg:grid-cols-[1fr_22rem]">
                <CartItemList lines={details} />
                <aside className="flex flex-col gap-6 rounded-card border border-border bg-surface p-5 lg:sticky lg:top-4">
                  <OrderSummary totals={totals} coupon={coupon} checkoutBlocked={checkoutBlocked} />
                  <div className="border-t border-border pt-5">
                    <ShippingEstimator />
                  </div>
                  <div className="border-t border-border pt-5">
                    <CouponForm subtotal={totals.subtotal} appliedCoupon={coupon} belowMinimum={totals.couponBelowMinimum} />
                  </div>
                </aside>
              </div>
            )}
          </QueryState>
        )}
      </Container>
    </>
  )
}
