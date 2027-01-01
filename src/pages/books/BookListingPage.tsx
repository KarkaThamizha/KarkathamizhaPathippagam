import { useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { PageHeader, QueryState, Seo } from '@/components/common'
import { ActiveFilters, BookFilters, BookResults, ListingSkeleton, ListingToolbar } from '@/components/listing'
import { Button, Container, Drawer, EmptyState, Pagination } from '@/components/ui'
import { content } from '@/config/content'
import { useBookSearch } from '@/hooks/queries/useBookSearch'
import { useCategories } from '@/hooks/queries/useCategories'
import { useListingState } from '@/hooks/useListingState'
import { useRecordSearch } from '@/hooks/useRecordSearch'
import { NotFoundPage } from '@/pages/common/NotFoundPage'
import { paths, toCategory } from '@/routes/paths'
import type { BreadcrumbItem } from '@/types'
import { cn } from '@/utils/cn'
import { countActiveFilters } from '@/utils/listingParams'

const text = content.listing

/** Serves /books, /books/category/:category and /search. All state lives in the URL. */
export const BookListingPage = () => {
  const { pathname } = useLocation()
  const { params, view, update, clearAll, pageSearch, searchWithoutPage } = useListingState()
  const search = useBookSearch(params)
  useRecordSearch(params.query, search.isPlaceholderData ? undefined : search.data?.total)
  const categories = useCategories()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const resultsRef = useRef<HTMLDivElement>(null)

  const isSearchRoute = pathname === paths.search
  const category = params.category ? categories.data?.find((item) => item.slug === params.category) : undefined

  // Unknown category slug: wait for categories to load, then show the 404 page.
  if (params.category && categories.isSuccess && !category) {
    return <NotFoundPage />
  }

  const title = params.query
    ? text.searchTitle(params.query)
    : isSearchRoute
      ? text.searchTitleEmpty
      : (category?.name ?? (params.category ? text.breadcrumbBooks : text.allBooksTitle))

  const description = params.query ? undefined : (category?.description ?? text.allBooksDescription)

  const breadcrumbs: BreadcrumbItem[] = [{ label: text.breadcrumbHome, to: paths.home }]
  if (category) {
    breadcrumbs.push({ label: text.breadcrumbBooks, to: paths.books }, { label: category.name })
  } else {
    breadcrumbs.push({ label: isSearchRoute ? text.searchTitleEmpty : text.breadcrumbBooks })
  }

  const activeFilterCount = countActiveFilters(params)
  const canonicalPath = category ? toCategory(category.slug) : isSearchRoute ? paths.search : paths.books

  const scrollToResults = () => {
    resultsRef.current?.scrollIntoView({ block: 'start' })
  }

  return (
    <>
      <Seo
        title={title}
        description={category?.description ?? text.allBooksDescription}
        path={canonicalPath}
        noIndex={isSearchRoute || activeFilterCount > 0}
      />
      <PageHeader title={title} description={description} breadcrumbs={breadcrumbs} />

      <Container className="py-6 md:py-10">
        <QueryState query={search} loading={<ListingSkeleton />}>
          {(result) => (
            <div className="grid gap-8 lg:grid-cols-[16rem_1fr]">
              {/* Desktop sidebar */}
              <aside aria-label={text.filtersTitle} className="hidden lg:block">
                <BookFilters
                  params={params}
                  facets={result.facets}
                  onChange={update}
                  categorySearch={searchWithoutPage}
                />
              </aside>

              {/* Mobile / tablet filters */}
              <Drawer
                open={filtersOpen}
                onClose={() => setFiltersOpen(false)}
                title={text.filtersTitle}
                footer={
                  <Button fullWidth onClick={() => setFiltersOpen(false)}>
                    {text.showResults(result.total)}
                  </Button>
                }
              >
                <div className="p-4">
                  <BookFilters
                    params={params}
                    facets={result.facets}
                    onChange={update}
                    categorySearch={searchWithoutPage}
                  />
                </div>
              </Drawer>

              <div ref={resultsRef} className="flex min-w-0 scroll-mt-4 flex-col gap-4">
                <ListingToolbar
                  params={{ ...params, page: result.page }}
                  view={view}
                  total={result.total}
                  onChange={update}
                  onOpenFilters={() => setFiltersOpen(true)}
                  activeFilterCount={activeFilterCount}
                />
                <ActiveFilters params={params} facets={result.facets} onChange={update} onClearAll={clearAll} />

                <div
                  aria-busy={search.isPlaceholderData}
                  className={cn('transition-opacity', search.isPlaceholderData && 'opacity-60')}
                >
                  {result.total === 0 ? (
                    <EmptyState
                      title={text.emptyTitle}
                      description={text.emptyText}
                      action={
                        activeFilterCount > 0 ? (
                          <Button variant="outline" onClick={clearAll}>
                            {text.emptyAction}
                          </Button>
                        ) : undefined
                      }
                    />
                  ) : (
                    <BookResults books={result.items} view={view} />
                  )}
                </div>

                <Pagination
                  page={result.page}
                  totalPages={result.totalPages}
                  getHref={(page) => `${pathname}${pageSearch(page)}`}
                  onNavigate={scrollToResults}
                  className="mt-4"
                />
              </div>
            </div>
          )}
        </QueryState>
      </Container>
    </>
  )
}
