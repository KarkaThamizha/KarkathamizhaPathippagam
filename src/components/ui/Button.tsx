import type { ButtonProps } from '@/types'
import { cn } from '@/utils/cn'
import { buttonClasses } from './buttonStyles'

export const Button = ({ variant, size, fullWidth, className, type = 'button', ...props }: ButtonProps) => (
  <button type={type} className={cn(buttonClasses({ variant, size, fullWidth }), className)} {...props} />
)
