import type { SkeletonProps } from '@/types'
import { cn } from '@/utils/cn'

export const Skeleton = ({ className, ...props }: SkeletonProps) => (
  <div aria-hidden="true" className={cn('animate-pulse rounded-control bg-surface-muted', className)} {...props} />
)
