import { useCallback, useState } from 'react'
import { useAsyncData } from '../../hooks/useAsyncData'
import { useDebounce } from '../../hooks/useDebounce'
import { storeService } from '../../services/storeService'
import { ratingService } from '../../services/ratingService'
import { StoreCard } from '../../components/stores/StoreCard'
import { PageHeader } from '../../components/common/PageHeader'
import { SearchToolbar } from '../../components/common/SearchToolbar'
import { Loader } from '../../components/common/Loader'

export function BrowseStores() {
  const [query, setQuery] = useState(''); const [notice, setNotice] = useState(''); const debounced = useDebounce(query)
  const load = useCallback(() => storeService.list(`?q=${encodeURIComponent(debounced)}&pageSize=50`), [debounced])
  const { data, loading, error, reload } = useAsyncData(load)
  async function rate(storeId: string, value: number) { try { await ratingService.submit(storeId, value); setNotice('Rating saved. You can update it at any time.'); await reload() } catch (reason) { setNotice(reason instanceof Error ? reason.message : 'Could not save your rating') } }
  return <><PageHeader title="Browse stores" subtitle="Search by store name or address and leave a rating." /><SearchToolbar value={query} onChange={setQuery} placeholder="Search by store name or address" count={data?.total} />{notice && <div className="notice page-alert">{notice}<button onClick={() => setNotice('')}>×</button></div>}{error && <div className="alert">{error}</div>}{loading ? <Loader /> : <div className="store-grid">{(data?.data ?? []).map((store) => <StoreCard key={store.id} store={store} onRate={(id, value) => void rate(id, value)} />)}</div>}{!loading && !data?.data.length && <div className="empty-state"><h3>No stores found</h3><p>Try a different search term.</p></div>}</>
}
