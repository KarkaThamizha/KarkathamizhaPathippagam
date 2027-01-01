import type { PriceProps, PriceSize } from '@/types'
import { cn } from '@/utils/cn'
import { formatPrice } from '@/utils/format'

const sizes: Record<PriceSize, string> = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-xl',
}

export const Price = ({ amount, originalAmount, size = 'md', className }: PriceProps) => {
  const onSale = originalAmount !== undefined && originalAmount > amount

  return (
    <span className={cn('inline-flex flex-wrap items-baseline gap-x-2', sizes[size], className)}>
      <span className="font-semibold text-foreground">
        {onSale && <span className="sr-only">Sale price </span>}
        {formatPrice(amount)}
      </span>
      {onSale && (
        <s className="text-[0.85em] text-muted-foreground">
          <span className="sr-only">Original price </span>
          {formatPrice(originalAmount)}
        </s>
      )}
    </span>
  )
}
