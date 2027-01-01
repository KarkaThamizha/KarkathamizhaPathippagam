import { LuCircleAlert, LuCircleCheck, LuCircleX } from 'react-icons/lu'
import { content } from '@/config/content'
import type { StockStatusProps } from '@/types'
import { cn } from '@/utils/cn'
import { getStockStatus } from '@/utils/stock'

const labels = content.bookDetail.stock

export const StockStatus = ({ stock }: StockStatusProps) => {
  const status = getStockStatus(stock)
  const StatusIcon = status === 'in-stock' ? LuCircleCheck : status === 'low-stock' ? LuCircleAlert : LuCircleX
  const label = status === 'low-stock' ? labels['low-stock'](stock) : labels[status]

  return (
    <p
      className={cn(
        'inline-flex items-center gap-1.5 text-sm font-medium',
        status === 'in-stock' && 'text-success',
        status === 'low-stock' && 'text-foreground',
        status === 'out-of-stock' && 'text-danger',
      )}
    >
      <StatusIcon aria-hidden="true" className={cn('size-4', status === 'low-stock' && 'text-danger')} />
      {label}
    </p>
  )
}
