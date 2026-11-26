import { NavLink } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import type { Role } from '../../types/auth.types'

const links: Record<Role, [string, string, string][]> = {
  ADMIN: [['Overview', '/admin', '▦'], ['Manage stores', '/admin/stores', '⌂'], ['Manage users', '/admin/users', '♙'], ['Profile', '/admin/profile', '◉'], ['Change password', '/admin/password', '⚿']],
  USER: [['Overview', '/user', '▦'], ['Browse stores', '/user/stores', '⌕'], ['My ratings', '/user/ratings', '☆'], ['Profile', '/user/profile', '◉'], ['Change password', '/user/password', '⚿']],
  STORE_OWNER: [['Overview', '/owner', '▦'], ['Customer ratings', '/owner/ratings', '☆'], ['Customer list', '/owner/customers', '♙'], ['Profile', '/owner/profile', '◉'], ['Change password', '/owner/password', '⚿']],
}

export function Sidebar() {
  const { user, logout } = useAuth()
  if (!user) return null
  return <aside className="sidebar"><NavLink className="brand" to="/"><span className="brand-mark">r</span><span>ratesphere</span></NavLink><div className="workspace-chip"><div className="workspace-icon">R</div><div><b>RateSphere</b><small>Workspace</small></div><span className="chevron">⌄</span></div><div className="nav-caption">{user.role === 'ADMIN' ? 'Workspace' : user.role === 'USER' ? 'Discover' : 'Store insights'}</div><nav>{links[user.role].map(([label, path, icon]) => <NavLink key={path} to={path} end={path === '/admin' || path === '/owner' || path === '/user'} className={({ isActive }: { isActive: boolean }) => `nav-link ${isActive ? 'active' : ''}`}><span className="nav-icon">{icon}</span>{label}</NavLink>)}</nav><div className="sidebar-bottom"><div className="help-card"><div className="help-icon">✳</div><b>Need a hand?</b><p>Explore your workspace and find what you need.</p><span className="muted">Role-based workspace</span></div><div className="profile-mini"><div className="avatar">{user.name.charAt(0).toUpperCase()}</div><span className="profile-text"><b>{user.name}</b><small>{user.role.replace('_', ' ').toLowerCase()}</small></span><button className="logout-icon" title="Sign out" aria-label="Sign out" onClick={() => void logout()}>↪</button></div></div></aside>
}
