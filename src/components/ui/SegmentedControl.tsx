import type { SegmentedControlProps } from '@/types'
import { cn } from '@/utils/cn'

/** A small radio group styled as joined buttons (e.g. Grid / List). Arrow keys move between options. */
export const SegmentedControl = <T extends string>({
  label,
  name,
  options,
  value,
  onChange,
  iconOnly = false,
  className,
}: SegmentedControlProps<T>) => (
  <div role="radiogroup" aria-label={label} className={cn('inline-flex rounded-control border border-input p-0.5', className)}>
    {options.map((option) => {
      const OptionIcon = option.icon
      const checked = option.value === value
      return (
        <label
          key={option.value}
          title={iconOnly ? option.label : undefined}
          className={cn(
            'relative inline-flex h-9 min-w-9 cursor-pointer items-center justify-center gap-1.5 rounded-[calc(var(--radius-control)-2px)] px-2.5 text-sm transition-colors has-focus-visible:outline-2 has-focus-visible:outline-ring',
            checked ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
          )}
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={checked}
            onChange={() => onChange(option.value)}
            className="sr-only"
          />
          {OptionIcon && <OptionIcon aria-hidden="true" className="size-4" />}
          <span className={cn(iconOnly && 'sr-only')}>{option.label}</span>
        </label>
      )
    })}
  </div>
)
