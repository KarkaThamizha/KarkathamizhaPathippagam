import type { FeaturedAuthor } from '../author'
import type { Book } from '../book'
import type { Testimonial } from '../testimonial'

export interface HeroSlideProps {
  book: Book
}

export interface FeaturedAuthorCardProps {
  featured: FeaturedAuthor
}

export interface TestimonialCardProps {
  testimonial: Testimonial
}
