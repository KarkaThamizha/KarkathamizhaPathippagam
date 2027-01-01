export type ToastAction = { label: string; to: string } | { label: string; onClick: () => void }

export type ToastTone = 'default' | 'success' | 'error'

export interface Toast {
  id: string
  message: string
  tone?: ToastTone
  action?: ToastAction
}

export type ToastInput = Omit<Toast, 'id'>

export interface ToastContextValue {
  show: (toast: ToastInput) => void
  dismiss: (id: string) => void
}
