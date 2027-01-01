import { LuMonitor, LuMoon, LuSun } from 'react-icons/lu'
import { IconButton } from '@/components/ui'
import { useTheme } from '@/hooks/useTheme'
import { themeCycle } from '@/theme/themeUtils'

const icons = { light: LuSun, dark: LuMoon, system: LuMonitor } as const
const names = { light: 'light', dark: 'dark', system: 'system' } as const

/** Cycles light → dark → system. */
export const ThemeToggle = () => {
  const { theme, setTheme } = useTheme()
  const next = themeCycle[(themeCycle.indexOf(theme) + 1) % themeCycle.length]

  return (
    <IconButton
      icon={icons[theme]}
      label={`Theme: ${names[theme]}. Switch to ${names[next]}`}
      onClick={() => setTheme(next)}
    />
  )
}
