import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAsyncData } from '../../hooks/useAsyncData.ts'
import { useDebounce } from '../../hooks/useDebounce'
import { storeService } from '../../services/storeService'
import { StoreTable } from '../../components/stores/StoreTable'
import { PageHeader } from '../../components/common/PageHeader'
import { SearchToolbar } from '../../components/common/SearchToolbar'
import { Loader } from '../../components/common/Loader'
import { ConfirmDialog } from '../../components/common/ConfirmDialog'
import type { StoreRecord } from '../../types/store.types'

export function ManageStores() {
  const [query, setQuery] = useState(''); const [pendingDelete, setPendingDelete] = useState<StoreRecord | null>(null)
  const debounced = useDebounce(query); const load = useCallback(() => storeService.adminList(`?q=${encodeURIComponent(debounced)}&pageSize=50`), [debounced]); const { data, loading, error, reload } = useAsyncData(load)
  async function remove() { if (!pendingDelete) return; await storeService.remove(pendingDelete.id); setPendingDelete(null); await reload() }
  return <><PageHeader title="Manage stores" subtitle="Search, review, and maintain store listings." action={<Link className="button button-primary" to="/admin/stores/new">＋ Add store</Link>} /><SearchToolbar value={query} onChange={setQuery} placeholder="Search stores by name, email or address" count={data?.total} />{error && <div className="alert">{error}</div>}{loading ? <Loader /> : <StoreTable stores={data?.data ?? []} onDelete={setPendingDelete} />}{pendingDelete && <ConfirmDialog title="Delete this store?" message={`“${pendingDelete.name}” and its ratings will be removed.`} confirmLabel="Delete store" onCancel={() => setPendingDelete(null)} onConfirm={() => void remove()} />}</>
}
