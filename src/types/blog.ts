export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  /** ISO 8601 date string. */
  publishedAt: string
  commentCount: number
  imageUrl?: string
}
