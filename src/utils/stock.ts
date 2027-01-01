import type { StockStatus } from '@/types'

/** At or below this many copies the page shows "Only N left". */
export const LOW_STOCK_THRESHOLD = 5

/** Most copies one order line can hold, regardless of stock. */
export const MAX_ORDER_QUANTITY = 10

export const getStockStatus = (stock: number): StockStatus =>
  stock <= 0 ? 'out-of-stock' : stock <= LOW_STOCK_THRESHOLD ? 'low-stock' : 'in-stock'
