import { use } from 'react'
import { AuthContext } from '@/providers/AuthContext'

export const useAuth = () => {
  const context = use(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside <AuthProvider>')
  }
  return context
}
