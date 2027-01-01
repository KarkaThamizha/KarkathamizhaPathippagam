import { Link } from 'react-router'
import { content } from '@/config/content'
import { useCategories } from '@/hooks/queries/useCategories'
import { toCategory } from '@/routes/paths'
import type { BookDetailRow, BookDetailsListProps } from '@/types'
import { formatDate } from '@/utils/format'

const text = content.bookDetail

/** "Additional information" as a definition list. Rows without a value are skipped. */
export const BookDetailsList = ({ book }: BookDetailsListProps) => {
  const { details } = book
  const categories = useCategories()
  const categoryName = categories.data?.find((category) => category.slug === book.category)?.name ?? book.category

  const rows: BookDetailRow[] = [
    { label: text.details.isbn, value: details.isbn },
    { label: text.details.format, value: text.formats[details.format] },
    { label: text.details.pages, value: details.pages },
    { label: text.details.language, value: details.language },
    { label: text.details.publisher, value: details.publisher },
    { label: text.details.publishedAt, value: formatDate(book.publishedAt, { dateStyle: 'long' }) },
    {
      label: text.details.category,
      value: (
        <Link to={toCategory(book.category)} className="text-link hover:underline">
          {categoryName}
        </Link>
      ),
    },
    { label: text.details.dimensions, value: details.format === 'ebook' ? null : details.dimensions },
    { label: text.details.weight, value: details.weightGrams > 0 ? `${details.weightGrams} g` : null },
  ]

  return (
    <dl className="grid max-w-2xl grid-cols-[minmax(0,10rem)_1fr] overflow-hidden rounded-card border border-border text-sm">
      {rows
        .filter((row) => row.value !== null)
        .map((row) => (
          <div
            key={row.label}
            className="col-span-2 grid grid-cols-subgrid border-b border-border last:border-b-0 even:bg-surface-muted"
          >
            <dt className="px-4 py-2.5 font-medium">{row.label}</dt>
            <dd className="min-w-0 px-4 py-2.5 break-words text-muted-foreground">{row.value}</dd>
          </div>
        ))}
    </dl>
  )
}
