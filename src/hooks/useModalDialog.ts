import { useEffect, useRef } from 'react'

/**
 * Opens/closes a native <dialog> as a modal in sync with `open`, and locks page scroll while open.
 * The browser handles focus trapping, Esc and restoring focus.
 */
export const useModalDialog = (open: boolean) => {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = previous
    }
  }, [open])

  return dialogRef
}
