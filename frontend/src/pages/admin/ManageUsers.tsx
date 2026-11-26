import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAsyncData } from '../../hooks/useAsyncData.ts'
import { useDebounce } from '../../hooks/useDebounce'
import { userService } from '../../services/userService'
import { UserTable } from '../../components/users/UserTable'
import { PageHeader } from '../../components/common/PageHeader'
import { SearchToolbar } from '../../components/common/SearchToolbar'
import { Loader } from '../../components/common/Loader'
import { ConfirmDialog } from '../../components/common/ConfirmDialog'
import type { UserRecord } from '../../types/user.types'
import '../../adminFilters.css'

export function ManageUsers() {
  const [query, setQuery] = useState(''); const [role, setRole] = useState(''); const [pendingDelete, setPendingDelete] = useState<UserRecord | null>(null); const [notice, setNotice] = useState(''); const [actionError, setActionError] = useState(''); const debounced = useDebounce(query)
  const load = useCallback(() => userService.list(`?q=${encodeURIComponent(debounced)}${role ? `&role=${encodeURIComponent(role)}` : ''}&pageSize=50`), [debounced, role])
  const { data, loading, error, reload } = useAsyncData(load)
  async function removeUser() {
    if (!pendingDelete) return
    setActionError('')
    try { await userService.remove(pendingDelete.id); setNotice(`${pendingDelete.name} was deleted.`); setPendingDelete(null); await reload() }
    catch (reason) { setActionError(reason instanceof Error ? reason.message : 'Could not delete user'); setPendingDelete(null) }
  }
  return <><PageHeader title="Manage users" subtitle="Search people, inspect roles, and manage accounts." action={<Link className="button button-primary" to="/admin/users/new">＋ Add user</Link>} /><SearchToolbar value={query} onChange={setQuery} placeholder="Search by name, email or address" count={data?.total} filterValue={role} onFilterChange={setRole} filterOptions={[{ value: '', label: 'All roles' }, { value: 'USER', label: 'Normal user' }, { value: 'ADMIN', label: 'Administrator' }, { value: 'STORE_OWNER', label: 'Store owner' }]} />{notice && <div className="notice page-alert">{notice}<button onClick={() => setNotice('')}>×</button></div>}{actionError && <div className="alert page-alert">{actionError}<button onClick={() => setActionError('')}>×</button></div>}{error && <div className="alert">{error}</div>}{loading ? <Loader /> : <UserTable users={data?.data ?? []} onDelete={setPendingDelete} />}{pendingDelete && <ConfirmDialog title="Delete this user?" message={pendingDelete.role === 'STORE_OWNER' ? `This also deletes ${pendingDelete.name}'s store and its ratings.` : `Delete ${pendingDelete.name}'s account and submitted ratings?`} confirmLabel="Delete user" onCancel={() => setPendingDelete(null)} onConfirm={() => void removeUser()} />}</>
}
