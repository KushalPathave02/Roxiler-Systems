import { useCallback, useState, type FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { PageHeader } from '../../components/common/PageHeader'
import { Loader } from '../../components/common/Loader'
import { useAsyncData } from '../../hooks/useAsyncData'
import { userService } from '../../services/userService'
import type { Role } from '../../types/auth.types'
import type { UserRecord } from '../../types/user.types'

export function EditUser() {
  const { id = '' } = useParams()
  const load = useCallback(() => userService.get(id), [id])
  const { data, loading, error } = useAsyncData(load)
  return <><PageHeader title="Edit user" subtitle="Update account details and role." />{loading && <Loader />}{error && <div className="alert">{error}</div>}{data && <EditUserForm key={data.user.id} user={data.user} />}</>
}

function EditUserForm({ user }: { user: UserRecord }) {
  const navigate = useNavigate()
  const [role, setRole] = useState<Role>(user.role)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaving(true); setError('')
    const values = new FormData(event.currentTarget)
    try {
      await userService.update(user.id, { name: String(values.get('name')), email: String(values.get('email')), address: String(values.get('address')), role })
      navigate(`/admin/users/${user.id}`, { replace: true })
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not update user')
    } finally { setSaving(false) }
  }

  return <form className="panel editor-form" onSubmit={submit}><h2>Account details</h2><label>Full name<input name="name" defaultValue={user.name} minLength={20} maxLength={60} required /></label><label>Email<input name="email" defaultValue={user.email} type="email" required /></label><label>Address<input name="address" defaultValue={user.address} maxLength={400} /></label>{user.role === 'STORE_OWNER' ? <><div><h3>Role</h3><span className="role-pill">Store owner</span><p className="field-hint">Owner role stays linked to this account’s store. To change the store, use Manage stores.</p></div><div className="section-title"><Link className="text-button" to={`/admin/users/${user.id}`}>View user details →</Link></div></> : <label>Role<select name="role" value={role} onChange={(event) => setRole(event.target.value as Role)}><option value="USER">Normal user</option><option value="ADMIN">Administrator</option></select></label>}{error && <div className="alert">{error}</div>}<div className="dialog-actions"><Link className="button button-secondary" to={`/admin/users/${user.id}`}>Cancel</Link><button className="button button-primary" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button></div></form>
}
