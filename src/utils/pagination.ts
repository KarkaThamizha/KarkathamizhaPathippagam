import type { PaginationItem } from '@/types'

/**
 * Page numbers to show, e.g. [1, 'ellipsis-start', 4, 5, 6, 'ellipsis-end', 10].
 * Always shows the first and last page plus `siblings` pages either side of the current one.
 */
export const getPaginationItems = (page: number, totalPages: number, siblings = 1): PaginationItem[] => {
  const totalShown = siblings * 2 + 5
  if (totalPages <= totalShown) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  const start = Math.max(page - siblings, 2)
  const end = Math.min(page + siblings, totalPages - 1)
  const items: PaginationItem[] = [1]

  if (start > 2) items.push('ellipsis-start')
  for (let current = start; current <= end; current += 1) items.push(current)
  if (end < totalPages - 1) items.push('ellipsis-end')
  items.push(totalPages)

  return items
}
