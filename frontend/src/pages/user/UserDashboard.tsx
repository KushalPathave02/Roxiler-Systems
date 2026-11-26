import { Link } from 'react-router-dom'
import { useAsyncData } from '../../hooks/useAsyncData'
import { storeService } from '../../services/storeService'
import { StoreCard } from '../../components/stores/StoreCard'
import { PageHeader } from '../../components/common/PageHeader'
import { Loader } from '../../components/common/Loader'
import { ratingService } from '../../services/ratingService'
import { useCallback, useState } from 'react'

export function UserDashboard() {
  const [message, setMessage] = useState('')
  const load = useCallback(() => storeService.list('?pageSize=3'), [])
  const { data, loading, error, reload } = useAsyncData(load)
  async function rate(storeId: string, value: number) { try { await ratingService.submit(storeId, value); setMessage('Your rating has been saved.'); await reload() } catch (reason) { setMessage(reason instanceof Error ? reason.message : 'Rating could not be saved') } }
  return <><PageHeader title="Discover something great" subtitle="Explore local stores and share your experience." action={<Link className="button button-primary" to="/user/stores">Browse all stores →</Link>} />{message && <div className="notice page-alert">{message}<button onClick={() => setMessage('')}>×</button></div>}{error && <div className="alert">{error}</div>}<div className="section-title"><div><h2>Places to explore</h2><p>Real ratings from your community.</p></div></div>{loading ? <Loader /> : <div className="store-grid">{(data?.data ?? []).map((store) => <StoreCard key={store.id} store={store} onRate={(id, value) => void rate(id, value)} />)}</div>}{!loading && !data?.data.length && <div className="empty-state"><h3>No stores yet</h3><p>Check back after an administrator adds stores.</p></div>}</>
}
