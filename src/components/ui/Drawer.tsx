import { useId } from 'react'
import { LuX } from 'react-icons/lu'
import { useModalDialog } from '@/hooks/useModalDialog'
import type { DrawerProps, DrawerSide } from '@/types'
import { cn } from '@/utils/cn'
import { IconButton } from './IconButton'

const sides: Record<DrawerSide, string> = {
  left: 'mr-auto',
  right: 'ml-auto',
}

/**
 * Side panel built on the native <dialog> (see useModalDialog). Closes on Esc, the close
 * button and a click on the backdrop.
 */
export const Drawer = ({ open, onClose, title, side = 'left', children, footer }: DrawerProps) => {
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
        'm-0 h-dvh max-h-none w-[min(20rem,85vw)] max-w-none bg-surface p-0 text-foreground shadow-elevated backdrop:bg-overlay',
        sides[side],
      )}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <h2 id={titleId} className="text-lg font-semibold">
            {title}
          </h2>
          <IconButton icon={LuX} label="Close" onClick={onClose} />
        </div>
        <div className="flex-1 overflow-y-auto">{children}</div>
        {footer && <div className="border-t border-border p-4">{footer}</div>}
      </div>
    </dialog>
  )
}
