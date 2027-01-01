import { BookCardSkeleton } from '@/components/book'
import { Skeleton } from '@/components/ui'

/** First-load placeholder for the listing page (sidebar + toolbar + grid). */
export const ListingSkeleton = () => (
  <div className="grid gap-8 lg:grid-cols-[16rem_1fr]">
    <div className="hidden flex-col gap-4 lg:flex">
      <Skeleton className="h-48" />
      <Skeleton className="h-40" />
      <Skeleton className="h-24" />
    </div>
    <div className="flex flex-col gap-4">
      <Skeleton className="h-20" />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
        {Array.from({ length: 8 }, (_, index) => (
          <BookCardSkeleton key={index} />
        ))}
      </div>
    </div>
  </div>
)
