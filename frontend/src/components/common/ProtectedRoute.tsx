import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import type { Role } from '../../types/auth.types'
import { roleHomes } from '../../utils/constants'
import { Loader } from './Loader'

export function ProtectedRoute({ roles }: { roles?: Role[] }) {
  const { user, ready } = useAuth()
  const location = useLocation()
  if (!ready) return <Loader label="Opening your RateSphere workspace…" />
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (roles && !roles.includes(user.role)) return <Navigate to={roleHomes[user.role]} replace />
  return <Outlet />
}
