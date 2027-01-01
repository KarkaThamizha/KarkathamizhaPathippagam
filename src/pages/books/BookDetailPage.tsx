import { useParams } from 'react-router'
import { BookDetailContent, BookDetailSkeleton } from '@/components/bookDetail'
import { QueryState } from '@/components/common'
import { useBook } from '@/hooks/queries/useBook'
import { NotFoundPage } from '@/pages/common/NotFoundPage'

/** /books/:slug. Loads the book, then renders the detail content (404 when the slug is unknown). */
export const BookDetailPage = () => {
  const { slug = '' } = useParams()
  const book = useBook(slug)

  return (
    <QueryState query={book} loading={<BookDetailSkeleton />}>
      {/* `key` resets local state (quantity, review form) when navigating to another book. */}
      {(data) => (data ? <BookDetailContent key={data.id} book={data} /> : <NotFoundPage />)}
    </QueryState>
  )
}
