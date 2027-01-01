import type { BadgeVariant, BookBadgeKind } from '@/types'

export const bookBadgeStyles: Record<BookBadgeKind, { label: string; variant: BadgeVariant }> = {
  sale: { label: 'Sale', variant: 'danger' },
  new: { label: 'New', variant: 'primary' },
  bestseller: { label: 'Bestseller', variant: 'accent' },
}
