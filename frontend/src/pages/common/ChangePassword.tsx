import { useState, type FormEvent } from 'react'
import { authService } from '../../services/authService'
import { PageHeader } from '../../components/common/PageHeader'

export function ChangePassword() {
  const [message, setMessage] = useState(''); const [error, setError] = useState('')
  async function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); const values = new FormData(event.currentTarget); setError(''); setMessage(''); try { await authService.changePassword(String(values.get('currentPassword')), String(values.get('newPassword'))); setMessage('Password changed successfully.'); event.currentTarget.reset() } catch (reason) { setError(reason instanceof Error ? reason.message : 'Password update failed') } }
  return <><PageHeader title="Change password" subtitle="Choose a new password for your account." />{message && <div className="notice">{message}</div>}{error && <div className="alert">{error}</div>}<form className="panel editor-form" onSubmit={submit}><label>Current password<input name="currentPassword" type="password" autoComplete="current-password" required /></label><label>New password<input name="newPassword" type="password" autoComplete="new-password" minLength={8} maxLength={16} pattern="(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}" required /></label><small className="field-hint">8–16 characters, with at least one uppercase letter and one symbol.</small><button className="button button-primary">Update password</button></form></>
}
