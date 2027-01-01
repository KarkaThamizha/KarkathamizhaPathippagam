import { LuX } from 'react-icons/lu'
import type { ChipProps } from '@/types'

/** A removable tag, e.g. an active filter. The whole chip is the remove button. */
export const Chip = ({ label, onRemove }: ChipProps) => (
  <button
    type="button"
    onClick={onRemove}
    aria-label={`Remove ${label}`}
    className="inline-flex h-8 max-w-full items-center gap-1.5 rounded-pill border border-border bg-surface-muted pr-2 pl-3 text-sm hover:border-foreground/30"
  >
    <span className="truncate">{label}</span>
    <LuX aria-hidden="true" className="size-3.5 shrink-0" />
  </button>
)
