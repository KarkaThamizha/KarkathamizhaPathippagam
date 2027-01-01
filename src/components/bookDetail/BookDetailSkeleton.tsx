import { Container, Skeleton } from '@/components/ui'

export const BookDetailSkeleton = () => (
  <Container className="py-8">
    <Skeleton className="mb-6 h-4 w-64" />
    <div className="grid gap-6 sm:grid-cols-[minmax(0,14rem)_1fr] md:gap-10 lg:grid-cols-[minmax(0,18rem)_1fr]">
      <Skeleton className="mx-auto aspect-[2/3] w-full max-w-60 sm:max-w-none" />
      <div className="flex flex-col gap-4">
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-12 w-64" />
      </div>
    </div>
  </Container>
)
