import { useState, type FormEvent } from 'react'
import type { StoreInput } from '../../types/store.types'
import type { UserRecord } from '../../types/user.types'

export function StoreForm({ onSubmit, owners, submitLabel = 'Create store' }: { onSubmit: (input: StoreInput) => Promise<void>; owners: UserRecord[]; submitLabel?: string }) {
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [ownerMode, setOwnerMode] = useState(owners.length ? 'existing' : 'new')
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaving(true); setError('')
    const values = Object.fromEntries(new FormData(event.currentTarget).entries()) as Record<string, string>
    const input: StoreInput = { name: values.storeName, email: values.storeEmail, address: values.storeAddress }
    if (ownerMode === 'existing') input.ownerId = values.ownerId
    else { input.ownerName = values.ownerName; input.ownerEmail = values.ownerEmail; input.ownerPassword = values.ownerPassword }
    try { await onSubmit(input) }
    catch (reason) { setError(reason instanceof Error ? reason.message : 'Unable to save store') }
    finally { setSaving(false) }
  }
  return <form className="panel editor-form" onSubmit={submit}><h2>Store details</h2><label>Store name<input name="storeName" maxLength={255} required /></label><label>Store email<input name="storeEmail" type="email" required /></label><label>Store address<input name="storeAddress" maxLength={400} required /></label><h3>Store owner</h3>{owners.length > 0 && <label>Owner account<select value={ownerMode} onChange={(event) => setOwnerMode(event.target.value)}><option value="existing">Link an existing owner (no new user)</option><option value="new">Create a new owner account</option></select></label>}{ownerMode === 'existing' && owners.length > 0 ? <label>Select owner<select name="ownerId" required defaultValue=""><option value="" disabled>Choose an owner</option>{owners.map((owner) => <option key={owner.id} value={owner.id}>{owner.name} — {owner.email}</option>)}</select></label> : <><label>Owner name<input name="ownerName" minLength={20} maxLength={60} required /></label><label>Owner email<input name="ownerEmail" type="email" required /></label><label>Temporary password<input name="ownerPassword" type="password" minLength={8} maxLength={16} pattern="(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}" required /></label><small className="field-hint">Creates one owner login and links the store to that user ID.</small></>}{error && <div className="alert">{error}</div>}<button className="button button-primary" disabled={saving}>{saving ? 'Saving…' : submitLabel}</button></form>
}
