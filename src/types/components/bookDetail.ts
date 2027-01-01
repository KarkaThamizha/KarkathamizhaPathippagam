import type { ReactNode } from 'react'
import type { Book } from '../book'
import type { Review, ReviewSummary } from '../review'

export interface BookDetailContentProps {
  book: Book
}

export interface BookOverviewProps {
  book: Book
  /** Number of customer reviews, shown next to the rating. */
  reviewCount?: number
}

export interface BookCoverZoomProps {
  book: Book
}

export interface StockStatusProps {
  stock: number
}

export interface BookPurchasePanelProps {
  book: Book
}

export interface BookInfoTabsProps {
  book: Book
}

export interface BookDetailsListProps {
  book: Book
}

/** One row of the "Additional information" list; rows with a null value are hidden. */
export interface BookDetailRow {
  label: string
  value: ReactNode
}

export interface ReviewSummaryCardProps {
  summary: ReviewSummary
}

export interface ReviewListProps {
  reviews: Review[]
}

export interface ReviewCardProps {
  review: Review
}

export interface ReviewFormProps {
  bookId: string
  bookTitle: string
}

export interface ShareButtonProps {
  title: string
  /** Defaults to the current page URL. */
  url?: string
}
