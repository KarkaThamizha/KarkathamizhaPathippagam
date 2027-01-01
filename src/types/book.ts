export type BookBadgeKind = 'sale' | 'new' | 'bestseller'

/** Named lists of books shown on the site. Maps to API filters later. */
export type BookCollection = 'hero' | 'spotlight' | 'featured' | 'bestsellers'

export type BookFormat = 'paperback' | 'hardcover' | 'ebook'

export type StockStatus = 'in-stock' | 'low-stock' | 'out-of-stock'

/** Bibliographic and physical details shown in the "Additional information" tab. */
export interface BookDetails {
  isbn: string
  pages: number
  language: string
  publisher: string
  format: BookFormat
  /** e.g. "21.6 × 14 × 1.8 cm" */
  dimensions: string
  weightGrams: number
}

export interface Book {
  id: string
  slug: string
  title: string
  authorId: string
  authorSlug: string
  authorName: string
  description: string
  /** Selling price in the site currency. */
  price: number
  /** Price before discount; when set and higher than `price`, the book is on sale. */
  originalPrice?: number
  /** 0 to 5, half steps allowed. */
  rating: number
  coverUrl?: string
  /** Category slug. */
  category: string
  /** ISO 8601 date; used for "Newest" sorting. */
  publishedAt: string
  badges?: BookBadgeKind[]
  collections?: BookCollection[]
  /** Longer text for the detail page "Summary" tab (paragraphs). Falls back to `description`. */
  summary?: string[]
  /** Copies available. 0 = out of stock. */
  stock: number
  details: BookDetails
}
