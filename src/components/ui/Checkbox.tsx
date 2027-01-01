import type { CheckboxProps } from '@/types'
import { cn } from '@/utils/cn'

export const Checkbox = ({ label, hint, className, ...props }: CheckboxProps) => (
  <label className={cn('flex min-h-10 cursor-pointer items-center gap-3 text-sm', className)}>
    <input type="checkbox" className="size-4 shrink-0 accent-primary" {...props} />
    <span className="min-w-0 flex-1 break-words">{label}</span>
    {hint !== undefined && <span className="shrink-0 text-xs text-muted-foreground">{hint}</span>}
  </label>
)
