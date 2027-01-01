import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// Teach tailwind-merge about the custom theme tokens so e.g. `rounded-card` overrides `rounded-control`.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ['control', 'card', 'pill'],
      shadow: ['card', 'elevated'],
      font: ['heading'],
    },
  },
})

/** Merge conditional class names and resolve Tailwind conflicts (last one wins). */
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))
