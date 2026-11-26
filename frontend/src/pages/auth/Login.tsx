import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { roleHomes } from '../../utils/constants'
import { AuthFrame } from './AuthFrame'

export function Login() {
  const { user, login } = useAuth(); const navigate = useNavigate(); const location = useLocation()
  const [busy, setBusy] = useState(false); const [error, setError] = useState('')
  if (user) return <Navigate to={roleHomes[user.role]} replace />
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError('')
    const values = new FormData(event.currentTarget)
    try { const current = await login(String(values.get('email')), String(values.get('password'))); navigate((location.state as { from?: string } | null)?.from ?? roleHomes[current.role], { replace: true }) }
    catch (reason) { setError(reason instanceof Error ? reason.message : 'Sign in failed') }
    finally { setBusy(false) }
  }
  return <AuthFrame eyebrow="Welcome back" title="Sign in to RateSphere" description="Enter your details to continue to your workspace."><form onSubmit={submit} className="auth-form"><label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label><label>Password<input name="password" type="password" autoComplete="current-password" required /></label>{error && <div className="alert">{error}</div>}<button className="button button-primary full" disabled={busy}>{busy ? 'Please wait…' : 'Sign in'} <span>→</span></button></form><p className="auth-switch">New to RateSphere? <Link to="/register">Create account</Link></p><div className="demo-hint"><span className="hint-dot" /><span>Admin access is ready after database setup.<br /><b>admin@ratesphere.dev</b> · <b>ChangeMe!123</b></span></div></AuthFrame>
}
