import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import { getSystemTheme, isThemePreference, subscribeToSystemTheme } from '@/theme/themeUtils'
import type { ProviderProps, ResolvedTheme, ThemePreference } from '@/types'
import { storage, storageKeys } from '@/utils/storage'
import { ThemeContext } from './ThemeContext'

const getServerTheme = (): ResolvedTheme => 'light'

const readStoredTheme = (): ThemePreference => {
  const stored = storage.get(storageKeys.theme)
  return isThemePreference(stored) ? stored : 'system'
}

export const ThemeProvider = ({ children }: ProviderProps) => {
  const [theme, setThemeState] = useState<ThemePreference>(readStoredTheme)
  const systemTheme = useSyncExternalStore(subscribeToSystemTheme, getSystemTheme, getServerTheme)
  const resolvedTheme = theme === 'system' ? systemTheme : theme

  // Sync the <html> class with the theme (index.html sets it once before React loads, to avoid a flash).
  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', resolvedTheme === 'dark')
  }, [resolvedTheme])

  const setTheme = useCallback((next: ThemePreference) => {
    setThemeState(next)
    storage.set(storageKeys.theme, next)
  }, [])

  const value = useMemo(() => ({ theme, resolvedTheme, setTheme }), [theme, resolvedTheme, setTheme])

  return <ThemeContext value={value}>{children}</ThemeContext>
}
