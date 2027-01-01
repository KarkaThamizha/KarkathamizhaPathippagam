import { Link } from 'react-router'
import { content } from '@/config/content'
import { toBook } from '@/routes/paths'
import type { OrderLinesProps } from '@/types'
import { formatPrice } from '@/utils/format'

const text = content.order

export const OrderLines = ({ lines }: OrderLinesProps) => (
  <ul className="divide-y divide-border">
    {lines.map((line) => (
      <li key={line.bookId} className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0">
        <div className="min-w-0">
          <Link to={toBook(line.slug)} className="font-medium break-words hover:text-link">
            {line.title}
          </Link>
          <p className="text-sm text-muted-foreground">
            {content.book.by} {line.authorName} · {text.qty(line.quantity)} × {formatPrice(line.price)}
          </p>
        </div>
        <p className="shrink-0 font-medium">{formatPrice(line.lineTotal)}</p>
      </li>
    ))}
  </ul>
)
