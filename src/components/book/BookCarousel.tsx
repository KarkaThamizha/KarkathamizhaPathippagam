import { Carousel } from '@/components/ui'
import type { BookCarouselProps } from '@/types'
import { BookCard } from './BookCard'

export const BookCarousel = ({
  label,
  books,
  heading,
  itemClassName = 'basis-1/2 sm:basis-1/3 md:basis-1/4 xl:basis-1/5',
}: BookCarouselProps) => (
  <Carousel label={label} heading={heading} itemClassName={itemClassName}>
    {books.map((book) => (
      <BookCard key={book.id} book={book} />
    ))}
  </Carousel>
)
