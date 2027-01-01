import type { IconButtonProps } from '@/types'
import { cn } from '@/utils/cn'
import { iconButtonClasses } from './buttonStyles'

export const IconButton = ({
  icon: IconComponent,
  label,
  variant = 'ghost',
  size = 'md',
  badge,
  className,
  type = 'button',
  ...props
}: IconButtonProps) => (
  <button
    type={type}
    aria-label={label}
    title={label}
    className={cn(iconButtonClasses(variant, size), className)}
    {...props}
  >
    <IconComponent aria-hidden="true" className="size-5" />
    {badge !== undefined && badge > 0 && (
      <span
        aria-hidden="true"
        className="absolute -top-0.5 -right-0.5 grid min-w-5 place-items-center rounded-pill bg-accent px-1 text-[0.6875rem] leading-5 font-semibold text-accent-foreground"
      >
        {badge > 99 ? '99+' : badge}
      </span>
    )}
  </button>
)
