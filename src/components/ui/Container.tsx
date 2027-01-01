import type { ContainerProps } from '@/types'
import { cn } from '@/utils/cn'

/** Centres content and applies the page gutter. Use for every full-width band. */
export const Container = ({ className, ...props }: ContainerProps) => (
  <div className={cn('mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8', className)} {...props} />
)
