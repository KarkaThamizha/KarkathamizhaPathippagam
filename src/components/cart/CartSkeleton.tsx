import { Skeleton } from '@/components/ui'

export const CartSkeleton = () => (
  <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
    <div className="flex flex-col gap-4 rounded-card border border-border bg-surface p-5">
      {Array.from({ length: 2 }, (_, index) => (
        <div key={index} className="grid grid-cols-[5.5rem_1fr] gap-4">
          <Skeleton className="aspect-[2/3]" />
          <div className="flex flex-col gap-3">
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-10 w-40" />
          </div>
        </div>
      ))}
    </div>
    <Skeleton className="h-80 rounded-card" />
  </div>
)
