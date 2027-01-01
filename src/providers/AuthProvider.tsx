import { useCallback, useEffect, useMemo, useState } from 'react'
import { clearTokens, getSavedUser, logoutEverywhere, watchLogin } from '@/services/centralLogin'
import type { AuthUser, ProviderProps } from '@/types'
import { AuthContext } from './AuthContext'

export const AuthProvider = ({ children }: ProviderProps) => {
  const [user, setUser] = useState<AuthUser | null>(getSavedUser)

  // TODO(api): once services call the API, also refresh when a call answers 401.
  useEffect(
    () =>
      watchLogin(() => {
        clearTokens()
        setUser(null)
      }),
    [],
  )

  const loginSuccess = useCallback(() => setUser(getSavedUser()), [])
  const value = useMemo(() => ({ user, loginSuccess, logout: logoutEverywhere }), [user, loginSuccess])

  return <AuthContext value={value}>{children}</AuthContext>
}
