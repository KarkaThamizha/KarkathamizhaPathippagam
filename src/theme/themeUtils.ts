import type { ResolvedTheme, ThemePreference } from '@/types'

const DARK_QUERY = '(prefers-color-scheme: dark)'

export const isThemePreference = (value: unknown): value is ThemePreference =>
  value === 'light' || value === 'dark' || value === 'system'

export const getSystemTheme = (): ResolvedTheme =>
  typeof window !== 'undefined' && window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light'

/** Subscribe to OS theme changes (for useSyncExternalStore). */
export const subscribeToSystemTheme = (onChange: () => void) => {
  const media = window.matchMedia(DARK_QUERY)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

/** Order used by the theme toggle button. */
export const themeCycle: ThemePreference[] = ['light', 'dark', 'system']
