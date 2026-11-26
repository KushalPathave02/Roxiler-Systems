import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { roleHomes } from '../../utils/constants'
import { validateRegistration } from '../../utils/validation'
import { AuthFrame } from './AuthFrame'

export function Register() {
  const { user, register } = useAuth(); const navigate = useNavigate()
  const [busy, setBusy] = useState(false); const [error, setError] = useState('')
  if (user) return <Navigate to={roleHomes[user.role]} replace />
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError('')
    const values = new FormData(event.currentTarget)
    const input = { name: String(values.get('name') ?? ''), email: String(values.get('email') ?? ''), address: String(values.get('address') ?? ''), password: String(values.get('password') ?? '') }
    const validationError = validateRegistration(input)
    if (validationError) { setError(validationError); return }
    setBusy(true)
    try { const current = await register(input); navigate(roleHomes[current.role], { replace: true }) }
    catch (reason) { setError(reason instanceof Error ? reason.message : 'Could not create account') }
    finally { setBusy(false) }
  }
  return <AuthFrame eyebrow="Join the community" title="Create your account" description="Start discovering and rating stores."><form onSubmit={submit} className="auth-form"><label>Full name<input name="name" minLength={20} maxLength={60} placeholder="Your full name (20–60 characters)" required /></label><label>Address<input name="address" maxLength={400} placeholder="Street, city, region" /></label><label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label><label>Password<input name="password" type="password" autoComplete="new-password" minLength={8} maxLength={16} pattern="(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}" placeholder="8–16 chars, uppercase + symbol" required /></label><small className="field-hint">Use 8–16 characters, with at least one uppercase letter and one symbol.</small>{error && <div className="alert">{error}</div>}<button className="button button-primary full" disabled={busy}>{busy ? 'Please wait…' : 'Create account'} <span>→</span></button></form><p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p></AuthFrame>
}
