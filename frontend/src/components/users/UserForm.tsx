import { useState, type FormEvent } from 'react'
import type { Role } from '../../types/auth.types'
import type { UserInput } from '../../types/user.types'

export function UserForm({ onSubmit }: { onSubmit: (input: UserInput) => Promise<void> }) {
  const [saving, setSaving] = useState(false); const [error, setError] = useState(''); const [role, setRole] = useState<Role>('USER')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaving(true); setError('')
    const values = Object.fromEntries(new FormData(event.currentTarget).entries()) as Record<string, string>
    const input: UserInput = { name: values.name, email: values.email, address: values.address, password: values.password, role }
    if (role === 'STORE_OWNER') input.store = { name: values.storeName, email: values.storeEmail, address: values.storeAddress }
    try { await onSubmit(input) }
    catch (reason) { setError(reason instanceof Error ? reason.message : 'Unable to create user') }
    finally { setSaving(false) }
  }
  return <form className="panel editor-form" onSubmit={submit}><h2>Account details</h2><label>Full name<input name="name" minLength={20} maxLength={60} required /></label><label>Email<input name="email" type="email" required /></label><label>Address<input name="address" maxLength={400} /></label><label>Temporary password<input name="password" type="password" minLength={8} maxLength={16} pattern="(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}" required /></label><label>Role<select name="role" value={role} onChange={(event) => setRole(event.target.value as Role)}><option value="USER">Normal user</option><option value="ADMIN">Administrator</option><option value="STORE_OWNER">Store owner</option></select></label>{role === 'STORE_OWNER' && <><h3>Store details — created with this owner account</h3><label>Store name<input name="storeName" maxLength={255} required /></label><label>Store email<input name="storeEmail" type="email" required /></label><label>Store address<input name="storeAddress" maxLength={400} required /></label><small className="field-hint">This creates one owner login and links the new store to that same user ID.</small></>}{error && <div className="alert">{error}</div>}<button className="button button-primary" disabled={saving}>{saving ? 'Creating…' : role === 'STORE_OWNER' ? 'Create owner and store' : 'Create user'}</button></form>
}
