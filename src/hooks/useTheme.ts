import { use } from 'react'
import { ThemeContext } from '@/providers/ThemeContext'

export const useTheme = () => {
  const context = use(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used inside <ThemeProvider>')
  }
  return context
}
