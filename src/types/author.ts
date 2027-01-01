import type { Book } from './book'
import type { SocialLink } from './navigation'

export interface Author {
  id: string
  slug: string
  name: string
  bio?: string
  photoUrl?: string
  socialLinks: SocialLink[]
}

/** Home page "Featured author" block: the author, a few of their books and one highlighted book. */
export interface FeaturedAuthor {
  author: Author
  books: Book[]
  highlight: Book
}
