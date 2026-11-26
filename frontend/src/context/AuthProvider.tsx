import { useCallback, useEffect, useMemo, useState, type PropsWithChildren } from 'react'
import type { AuthContextValue, SessionUser } from '../types/auth.types'
import { authService } from '../services/authService'
import { AuthContext } from './AuthContext'

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<SessionUser | null>(null)
  const [ready, setReady] = useState(false)

  const refreshUser = useCallback(async () => {
    const result = await authService.me()
    setUser(result.user)
  }, [])

  useEffect(() => {
    let mounted = true
    void authService.me().then(({ user: current }) => { if (mounted) setUser(current) }).catch(() => { if (mounted) setUser(null) }).finally(() => { if (mounted) setReady(true) })
    return () => { mounted = false }
  }, [])

  const value = useMemo<AuthContextValue>(() => ({
    user,
    ready,
    async login(email, password) { const result = await authService.login(email, password); setUser(result.user); return result.user },
    async register(values) { const result = await authService.register(values); setUser(result.user); return result.user },
    async logout() { await authService.logout(); setUser(null) },
    refreshUser,
  }), [user, ready, refreshUser])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
