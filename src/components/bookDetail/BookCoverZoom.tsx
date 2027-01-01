import { useState } from 'react'
import { LuZoomIn } from 'react-icons/lu'
import { BookCover } from '@/components/book'
import { Modal } from '@/components/ui'
import { content } from '@/config/content'
import type { BookCoverZoomProps } from '@/types'

const text = content.bookDetail

/** Book cover that opens a larger view in a modal (replaces the template's jQuery hover zoom). */
export const BookCoverZoom = ({ book }: BookCoverZoomProps) => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={text.enlargeCover(book.title)}
        className="group relative block w-full cursor-zoom-in rounded-control"
      >
        <BookCover book={book} decorative />
        <span
          aria-hidden="true"
          className="absolute right-2 bottom-2 grid size-9 place-items-center rounded-pill bg-surface/90 text-foreground shadow-card transition-transform group-hover:scale-110"
        >
          <LuZoomIn className="size-4" />
        </span>
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title={text.coverDialogTitle(book.title)} hideTitle size="lg">
        <BookCover book={book} className="mx-auto w-full max-w-md" />
      </Modal>
    </>
  )
}
