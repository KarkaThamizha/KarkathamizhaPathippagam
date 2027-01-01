export type ThemePreference = 'light' | 'dark' | 'system'

export type ResolvedTheme = 'light' | 'dark'

export interface ThemeContextValue {
  /** What the user chose. */
  theme: ThemePreference
  /** What is actually applied after resolving `system`. */
  resolvedTheme: ResolvedTheme
  setTheme: (theme: ThemePreference) => void
}
