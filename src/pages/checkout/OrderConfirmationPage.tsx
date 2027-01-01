import { useParams } from 'react-router'
import { QueryState, Seo } from '@/components/common'
import { OrderConfirmation } from '@/components/order'
import { Container, Skeleton } from '@/components/ui'
import { content } from '@/config/content'
import { useOrder } from '@/hooks/queries/useOrders'
import { NotFoundPage } from '@/pages/common/NotFoundPage'
import { toOrder } from '@/routes/paths'

/** /orders/:orderId: order confirmation (404 for unknown orders). */
export const OrderConfirmationPage = () => {
  const { orderId = '' } = useParams()
  const order = useOrder(orderId)

  return (
    <QueryState
      query={order}
      loading={
        <Container className="py-12">
          <Skeleton className="mx-auto h-96 max-w-4xl rounded-card" />
        </Container>
      }
    >
      {(data) =>
        data ? (
          <>
            <Seo title={content.order.seoTitle} path={toOrder(data.id)} noIndex />
            <OrderConfirmation order={data} />
          </>
        ) : (
          <NotFoundPage />
        )
      }
    </QueryState>
  )
}
