import { Link } from 'react-router-dom'
import { AuthFrame } from './AuthFrame'

export function ForgotPassword() {
  return <AuthFrame eyebrow="Account recovery" title="Password reset" description="Password reset email delivery is not configured for this local challenge build."><div className="alert">Ask your administrator to reset your account password. Admins can create a replacement account from Manage users.</div><p className="auth-switch"><Link to="/login">← Back to sign in</Link></p></AuthFrame>
}
