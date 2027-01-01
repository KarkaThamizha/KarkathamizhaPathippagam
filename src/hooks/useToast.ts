import { use } from 'react'
import { ToastContext } from '@/providers/ToastContext'

export const useToast = () => {
  const context = use(ToastContext)
  if (!context) {
    throw new Error('useToast must be used inside <ToastProvider>')
  }
  return context
}
