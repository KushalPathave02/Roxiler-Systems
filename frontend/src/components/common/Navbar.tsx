import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

export function Navbar() {
  const { user } = useAuth()
  const { pathname } = useLocation()
  const title = pathname.split('/').filter(Boolean).at(-1)?.replaceAll('-', ' ') ?? 'Overview'
  return <header className="topbar"><div className="breadcrumbs"><Link to="/">Workspace</Link><span className="crumb-sep">/</span><b>{title}</b></div><div className="top-actions"><div className="online"><span /> All systems operational</div><span className="top-avatar" title={user?.name}>{user?.name.charAt(0).toUpperCase()}</span></div></header>
}
