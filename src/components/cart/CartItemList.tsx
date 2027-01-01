import type { CartItemListProps } from '@/types'
import { CartItemRow } from './CartItemRow'

export const CartItemList = ({ lines }: CartItemListProps) => (
  <ul className="divide-y divide-border rounded-card border border-border bg-surface">
    {lines.map((line) => (
      <li key={line.book.id} className="p-4 sm:p-5">
        <CartItemRow line={line} />
      </li>
    ))}
  </ul>
)
