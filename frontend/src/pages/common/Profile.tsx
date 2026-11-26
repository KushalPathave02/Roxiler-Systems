import { useState, type FormEvent } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { authService } from '../../services/authService'
import { PageHeader } from '../../components/common/PageHeader'

export function Profile() {
  const { user, refreshUser } = useAuth(); const [message, setMessage] = useState(''); const [error, setError] = useState('')
  async function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); const values = new FormData(event.currentTarget); setError(''); setMessage(''); try { await authService.updateProfile({ name: String(values.get('name')), email: String(values.get('email')), address: String(values.get('address')) }); await refreshUser(); setMessage('Profile updated.') } catch (reason) { setError(reason instanceof Error ? reason.message : 'Profile update failed') } }
  return <><PageHeader title="Your profile" subtitle="Update your account contact details." />{message && <div className="notice">{message}</div>}{error && <div className="alert">{error}</div>}<form className="panel editor-form" onSubmit={submit}><label>Full name<input name="name" defaultValue={user?.name} minLength={20} maxLength={60} required /></label><label>Email<input name="email" defaultValue={user?.email} type="email" required /></label><label>Address<input name="address" defaultValue={user?.address} maxLength={400} /></label><button className="button button-primary">Save profile</button></form></>
}
