import { BookCarousel } from '@/components/book'
import { QueryState, Seo } from '@/components/common'
import { Breadcrumbs, Container, Section, SectionHeading, Skeleton } from '@/components/ui'
import { content } from '@/config/content'
import { useBookReviews } from '@/hooks/queries/useBookReviews'
import { useCategories } from '@/hooks/queries/useCategories'
import { useRelatedBooks } from '@/hooks/queries/useRelatedBooks'
import { paths, toBook, toCategory } from '@/routes/paths'
import type { BookDetailContentProps, BreadcrumbItem } from '@/types'
import { BookInfoTabs } from './BookInfoTabs'
import { BookOverview } from './BookOverview'
import { ReviewForm } from './ReviewForm'
import { ReviewList } from './ReviewList'
import { ReviewSummaryCard } from './ReviewSummaryCard'

const text = content.bookDetail

/** Everything on the book detail page once the book has loaded. */
export const BookDetailContent = ({ book }: BookDetailContentProps) => {
  const reviews = useBookReviews(book.id)
  const related = useRelatedBooks(book)
  const categories = useCategories()
  const category = categories.data?.find((item) => item.slug === book.category)

  const breadcrumbs: BreadcrumbItem[] = [
    { label: content.listing.breadcrumbHome, to: paths.home },
    { label: content.listing.breadcrumbBooks, to: paths.books },
    ...(category ? [{ label: category.name, to: toCategory(category.slug) }] : []),
    { label: book.title },
  ]

  return (
    <>
      <Seo title={`${book.title} by ${book.authorName}`} description={book.description} path={toBook(book.slug)} />

      <Container className="pt-6 pb-10 md:pt-8">
        <Breadcrumbs items={breadcrumbs} className="mb-6" />
        <BookOverview book={book} reviewCount={reviews.data?.summary.count} />
      </Container>

      <Section spacing="none" className="pb-10">
        <Container>
          <BookInfoTabs book={book} />
        </Container>
      </Section>

      <QueryState query={related} loading={null}>
        {(books) =>
          books.length > 0 && (
            <Section aria-labelledby="related-books" spacing="sm" className="border-t border-border">
              <Container>
                <BookCarousel
                  label={text.relatedTitle}
                  books={books}
                  heading={<SectionHeading id="related-books" title={text.relatedTitle} className="mb-0" />}
                />
              </Container>
            </Section>
          )
        }
      </QueryState>

      <Section
        id="reviews"
        aria-labelledby="reviews-title"
        spacing="md"
        className="scroll-mt-4 border-t border-border"
      >
        <Container>
          <SectionHeading id="reviews-title" title={text.reviewsTitle} />
          <div className="grid gap-8 lg:grid-cols-[20rem_1fr]">
            <QueryState query={reviews} loading={<Skeleton className="h-56 rounded-card" />}>
              {(data) => <ReviewSummaryCard summary={data.summary} />}
            </QueryState>
            <div className="flex min-w-0 flex-col gap-8">
              <QueryState query={reviews} loading={<Skeleton className="h-40 rounded-card" />}>
                {(data) => <ReviewList reviews={data.reviews} />}
              </QueryState>
              <ReviewForm bookId={book.id} bookTitle={book.title} />
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
