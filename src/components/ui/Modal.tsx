import { useId } from 'react'
import { LuX } from 'react-icons/lu'
import { useModalDialog } from '@/hooks/useModalDialog'
import type { ModalProps, ModalSize } from '@/types'
import { cn } from '@/utils/cn'
import { IconButton } from './IconButton'

const sizes: Record<ModalSize, string> = {
  md: 'w-[min(32rem,calc(100vw-2rem))]',
  lg: 'w-[min(48rem,calc(100vw-2rem))]',
}

/** Centred dialog built on the native <dialog> (see useModalDialog). */
export const Modal = ({ open, onClose, title, hideTitle = false, size = 'md', children }: ModalProps) => {
  const dialogRef = useModalDialog(open)
  const titleId = useId()

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className={cn(
        'm-auto max-h-[calc(100dvh-2rem)] max-w-none overflow-hidden rounded-card bg-surface p-0 text-foreground shadow-elevated backdrop:bg-overlay',
        sizes[size],
      )}
    >
      <div className="flex max-h-[calc(100dvh-2rem)] flex-col">
        <div className={cn('flex items-center gap-3 px-4 py-3', hideTitle ? 'justify-end' : 'border-b border-border')}>
          <h2 id={titleId} className={cn('flex-1 text-lg font-semibold', hideTitle && 'sr-only')}>
            {title}
          </h2>
          <IconButton icon={LuX} label="Close" onClick={onClose} />
        </div>
        <div className="overflow-y-auto px-4 pb-4">{children}</div>
      </div>
    </dialog>
  )
}
