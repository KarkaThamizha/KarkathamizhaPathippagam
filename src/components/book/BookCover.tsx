import { LuBookOpen } from 'react-icons/lu'
import { ImageWithFallback } from '@/components/ui'
import type { BookCoverProps } from '@/types'
import { cn } from '@/utils/cn'

/** Book cover image with a themed placeholder (title + author) when there is no cover yet. */
export const BookCover = ({ book, className, decorative = false }: BookCoverProps) => {
  const alt = decorative ? '' : `Cover of ${book.title} by ${book.authorName}`

  return (
    <div className={cn('@container aspect-[2/3] overflow-hidden rounded-control bg-secondary shadow-card', className)}>
      <ImageWithFallback
        src={book.coverUrl}
        alt={alt}
        className="size-full object-cover"
        fallback={
          <div
            role={decorative ? undefined : 'img'}
            aria-label={decorative ? undefined : alt}
            aria-hidden={decorative ? true : undefined}
            className="flex size-full flex-col items-center justify-center border-l-4 border-primary/70 p-2 text-secondary-foreground @[6rem]:items-stretch @[6rem]:justify-end @[6rem]:gap-3 @[6rem]:border-l-8 @[6rem]:p-3"
          >
            {/* Title and author only fit on covers 6rem wide or more; small thumbnails show just the icon.
                The top of the cover stays empty so badges can sit there. */}
            <span className="hidden font-heading text-sm leading-snug font-semibold break-words @[6rem]:mb-auto @[6rem]:line-clamp-4 @[6rem]:pt-8">
              {book.title}
            </span>
            <span className="flex items-center gap-2">
              <span className="hidden min-w-0 flex-1 text-xs opacity-75 @[6rem]:line-clamp-1">{book.authorName}</span>
              <LuBookOpen className="size-5 shrink-0 opacity-60" />
            </span>
          </div>
        }
      />
    </div>
  )
}
