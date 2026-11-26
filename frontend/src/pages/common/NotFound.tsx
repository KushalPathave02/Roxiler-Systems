import { Link } from 'react-router-dom'

export function NotFound() {
  return <div className="empty-state"><span className="empty-icon">404</span><h3>Page not found</h3><p>This page may have moved or is not available for your account.</p><Link className="button button-secondary" to="/">Return to your workspace</Link></div>
}
