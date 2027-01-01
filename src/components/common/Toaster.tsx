import { LuCircleAlert, LuCircleCheck, LuX } from 'react-icons/lu'
import { Link } from 'react-router'
import type { ToasterProps } from '@/types'
import { cn } from '@/utils/cn'

/**
 * Toast stack, bottom-centre on phones and bottom-right on larger screens.
 * The container is a polite live region, so new messages are announced.
 */
export const Toaster = ({ toasts, onDismiss }: ToasterProps) => (
  <div
    role="status"
    aria-live="polite"
    className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex flex-col items-center gap-2 sm:inset-x-auto sm:right-4 sm:items-end"
  >
    {toasts.map((toast) => {
      const ToneIcon = toast.tone === 'error' ? LuCircleAlert : toast.tone === 'success' ? LuCircleCheck : null
      return (
        <div
          key={toast.id}
          className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-card bg-inverse py-2 pr-2 pl-4 text-sm text-inverse-foreground shadow-elevated"
        >
          {ToneIcon && (
            <ToneIcon
              aria-hidden="true"
              className={cn('size-5 shrink-0', toast.tone === 'error' ? 'text-danger' : 'text-primary')}
            />
          )}
          <p className="min-w-0 flex-1 py-1 break-words">{toast.message}</p>
          {toast.action &&
            ('to' in toast.action ? (
              <Link
                to={toast.action.to}
                onClick={() => onDismiss(toast.id)}
                className="shrink-0 rounded-control px-2 py-1.5 font-semibold text-primary underline-offset-4 hover:underline"
              >
                {toast.action.label}
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => {
                  if (toast.action && 'onClick' in toast.action) toast.action.onClick()
                  onDismiss(toast.id)
                }}
                className="shrink-0 rounded-control px-2 py-1.5 font-semibold text-primary underline-offset-4 hover:underline"
              >
                {toast.action.label}
              </button>
            ))}
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            aria-label="Dismiss notification"
            className="grid size-8 shrink-0 place-items-center rounded-control text-inverse-muted hover:text-inverse-foreground"
          >
            <LuX aria-hidden="true" className="size-4" />
          </button>
        </div>
      )
    })}
  </div>
)
