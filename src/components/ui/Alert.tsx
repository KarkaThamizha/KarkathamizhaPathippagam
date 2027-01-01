import type { AlertProps, AlertVariant } from '@/types'
import { cn } from '@/utils/cn'

const variants: Record<AlertVariant, string> = {
  info: 'border-border bg-surface-muted',
  error: 'border-danger/40 bg-danger/10',
}

export const Alert = ({ variant = 'info', title, children, action, className }: AlertProps) => (
  <div
    role={variant === 'error' ? 'alert' : 'status'}
    className={cn(
      'flex flex-col gap-3 rounded-card border p-4 sm:flex-row sm:items-center sm:justify-between',
      variants[variant],
      className,
    )}
  >
    <div>
      <p className="font-medium">{title}</p>
      {children && <div className="mt-1 text-sm text-muted-foreground">{children}</div>}
    </div>
    {action}
  </div>
)
