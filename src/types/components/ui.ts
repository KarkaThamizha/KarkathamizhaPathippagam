import type { ComponentPropsWithRef, ReactNode } from 'react'
import type { IconType } from 'react-icons'
import type { Link } from 'react-router'

/* Buttons */

export type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonStyleOptions {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
}

export interface ButtonProps extends ComponentPropsWithRef<'button'>, ButtonStyleOptions {}

/** A react-router Link styled as a button. Use for navigation, Button for actions. */
export interface ButtonLinkProps extends ComponentPropsWithRef<typeof Link>, ButtonStyleOptions {}

export type IconButtonSize = 'sm' | 'md'

export interface IconButtonProps extends Omit<ComponentPropsWithRef<'button'>, 'children'> {
  /** A react-icons component, e.g. LuSearch from 'react-icons/lu'. */
  icon: IconType
  /** Accessible name; also shown as tooltip. Required because there is no visible text. */
  label: string
  variant?: ButtonVariant
  size?: IconButtonSize
  /** Small count bubble, e.g. cart items. */
  badge?: number
}

/* Layout primitives */

export type ContainerProps = ComponentPropsWithRef<'div'>

export type SectionSpacing = 'none' | 'sm' | 'md' | 'lg'

export interface SectionProps extends ComponentPropsWithRef<'section'> {
  spacing?: SectionSpacing
}

export interface SectionHeadingProps {
  id: string
  title: string
  as?: 'h2' | 'h3'
  /** Content aligned to the right of the heading (links, carousel controls). */
  actions?: ReactNode
  className?: string
}

/* Display */

export type BadgeVariant = 'primary' | 'accent' | 'neutral' | 'success' | 'danger'

export interface BadgeProps extends ComponentPropsWithRef<'span'> {
  variant?: BadgeVariant
}

export type RatingSize = 'sm' | 'md'

export interface RatingProps {
  /** 0 to `max`. Rounded to the nearest half. */
  value: number
  max?: number
  size?: RatingSize
  className?: string
}

export type PriceSize = 'sm' | 'md' | 'lg'

export interface PriceProps {
  amount: number
  /** Shown struck through when higher than `amount`. */
  originalAmount?: number
  size?: PriceSize
  className?: string
}

export interface ImageWithFallbackProps extends Omit<ComponentPropsWithRef<'img'>, 'src'> {
  src?: string
  /** Rendered when `src` is missing or fails to load. */
  fallback: ReactNode
}

export type SkeletonProps = ComponentPropsWithRef<'div'>

/* Forms */

export interface InputProps extends ComponentPropsWithRef<'input'> {
  label: string
  /** Keep the label for screen readers but hide it visually. */
  hideLabel?: boolean
  error?: string
  /** Helper text under the field, e.g. "We'll send order updates here". */
  hint?: string
  /** Fixed text shown inside the field before the value, e.g. "+91". */
  prefix?: string
}

export interface SelectOption {
  value: string
  label: string
}

export type SelectLayout = 'inline' | 'stacked'

export interface SelectProps extends Omit<ComponentPropsWithRef<'select'>, 'children'> {
  label: string
  hideLabel?: boolean
  options: SelectOption[]
  /** `inline` puts the label beside the select (toolbars); `stacked` puts it above (forms). */
  layout?: SelectLayout
  error?: string
  hint?: string
}

export interface RadioCardProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'children'> {
  title: string
  description?: ReactNode
  /** Right-aligned detail, e.g. a price or "Free". */
  aside?: ReactNode
  icon?: IconType
}

export interface CheckboxProps extends Omit<ComponentPropsWithRef<'input'>, 'type'> {
  label: ReactNode
  /** Secondary text after the label, e.g. a result count. */
  hint?: ReactNode
}

export interface RadioProps extends Omit<ComponentPropsWithRef<'input'>, 'type'> {
  label: ReactNode
  hint?: ReactNode
}

export interface RangeSliderProps {
  min: number
  max: number
  step?: number
  /** Selected [low, high]. */
  value: [number, number]
  /** Fires continuously while dragging. */
  onChange: (value: [number, number]) => void
  /** Fires when the user releases a thumb or finishes a keyboard change. */
  onCommit?: (value: [number, number]) => void
  /** Accessible names for the two thumbs. */
  labels: [string, string]
  /** Formats values for screen readers (aria-valuetext). */
  formatValue?: (value: number) => string
  className?: string
}

export interface SegmentedOption<T extends string> {
  value: T
  label: string
  icon?: IconType
}

export interface SegmentedControlProps<T extends string> {
  /** Accessible name of the group. */
  label: string
  name: string
  options: SegmentedOption<T>[]
  value: T
  onChange: (value: T) => void
  /** Show only icons (labels stay available to screen readers). */
  iconOnly?: boolean
  className?: string
}

export interface ChipProps {
  label: string
  onRemove: () => void
}

/* Navigation */

/** A page number, or a gap in the page list. */
export type PaginationItem = number | 'ellipsis-start' | 'ellipsis-end'

export interface PaginationProps {
  page: number
  totalPages: number
  /** Builds the link for a page so every page has a real, shareable URL. */
  getHref: (page: number) => string
  /** Called on click, e.g. to scroll the results into view. */
  onNavigate?: (page: number) => void
  className?: string
}

export interface BreadcrumbItem {
  label: string
  /** Omit for the current page (last item). */
  to?: string
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[]
  className?: string
}

/* Feedback */

export interface EmptyStateProps {
  icon?: IconType
  title: string
  description?: ReactNode
  action?: ReactNode
  className?: string
}

export interface TextareaProps extends ComponentPropsWithRef<'textarea'> {
  label: string
  hideLabel?: boolean
  error?: string
}

export interface QuantityInputProps {
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
  max: number
  disabled?: boolean
  /** Accessible names for the − / + buttons; include the item name when there are several steppers. */
  decreaseLabel?: string
  increaseLabel?: string
  className?: string
}

export interface RatingInputProps {
  /** Group label, e.g. "Your rating". */
  label: string
  name: string
  value: number | null
  onChange: (value: number) => void
  max?: number
  error?: string
  required?: boolean
}

/* Tabs */

export interface TabItem {
  id: string
  label: string
  content: ReactNode
}

export interface TabsProps {
  /** Accessible name of the tab list. */
  label: string
  tabs: TabItem[]
  className?: string
}

/* Overlays */

export type ModalSize = 'md' | 'lg'

export interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  /** Visually hide the title (it is still the dialog's accessible name). */
  hideTitle?: boolean
  size?: ModalSize
  children: ReactNode
}

export type DrawerSide = 'left' | 'right'

export interface DrawerProps {
  open: boolean
  onClose: () => void
  title: string
  side?: DrawerSide
  children: ReactNode
  /** Sticky footer, e.g. a "Show results" button. */
  footer?: ReactNode
}

/* Carousel */

export interface CarouselProps {
  /** Accessible name of the carousel region. */
  label: string
  /** Each child becomes one slide. */
  children: ReactNode
  /** Rendered on the left of the prev/next controls, usually a SectionHeading title. */
  heading?: ReactNode
  /** Width of each slide, e.g. "basis-1/2 sm:basis-1/3". Defaults to full width. */
  itemClassName?: string
  className?: string
}

/* Feedback */

export type AlertVariant = 'info' | 'error'

export interface AlertProps {
  variant?: AlertVariant
  title: string
  children?: ReactNode
  action?: ReactNode
  className?: string
}
