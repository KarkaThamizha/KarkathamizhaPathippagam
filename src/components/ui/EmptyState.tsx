import { LuSearchX } from 'react-icons/lu'
import type { EmptyStateProps } from '@/types'
import { cn } from '@/utils/cn'

export const EmptyState = ({ icon: StateIcon = LuSearchX, title, description, action, className }: EmptyStateProps) => (
  <div
    role="status"
    className={cn(
      'flex flex-col items-center gap-3 rounded-card border border-dashed border-border px-6 py-12 text-center',
      className,
    )}
  >
    <StateIcon aria-hidden="true" className="size-10 text-muted-foreground" />
    <p className="font-heading text-lg font-semibold">{title}</p>
    {description && <div className="max-w-md text-sm text-muted-foreground">{description}</div>}
    {action}
  </div>
)
