import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Toaster } from '@/components/common/Toaster'
import { TOAST_DURATION_MS } from '@/config/commerce'
import type { ProviderProps, Toast, ToastInput } from '@/types'
import { ToastContext } from './ToastContext'

const MAX_TOASTS = 3

/** Short notifications ("Added to cart", "Removed… Undo"). Rendered by <Toaster> in a live region. */
export const ToastProvider = ({ children }: ProviderProps) => {
  const [toasts, setToasts] = useState<Toast[]>([])
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>())
  const nextId = useRef(0)

  const dismiss = useCallback((id: string) => {
    clearTimeout(timers.current.get(id))
    timers.current.delete(id)
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const show = useCallback(
    (input: ToastInput) => {
      nextId.current += 1
      const id = `toast-${nextId.current}`
      setToasts((current) => [...current, { ...input, id }].slice(-MAX_TOASTS))
      timers.current.set(
        id,
        setTimeout(() => dismiss(id), TOAST_DURATION_MS),
      )
    },
    [dismiss],
  )

  useEffect(() => {
    const pending = timers.current
    return () => pending.forEach((timer) => clearTimeout(timer))
  }, [])

  const value = useMemo(() => ({ show, dismiss }), [show, dismiss])

  return (
    <ToastContext value={value}>
      {children}
      <Toaster toasts={toasts} onDismiss={dismiss} />
    </ToastContext>
  )
}
