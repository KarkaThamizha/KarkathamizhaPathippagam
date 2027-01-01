import { Skeleton } from '@/components/ui'

export const BookCardSkeleton = () => (
  <div className="flex flex-col gap-3 rounded-card border border-border bg-surface p-3">
    <Skeleton className="aspect-[2/3] w-full" />
    <Skeleton className="h-4 w-3/4" />
    <Skeleton className="h-3 w-1/2" />
    <Skeleton className="h-9 w-full" />
  </div>
)
