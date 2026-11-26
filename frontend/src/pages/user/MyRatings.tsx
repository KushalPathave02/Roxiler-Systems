import { useCallback } from 'react'
import { useAsyncData } from '../../hooks/useAsyncData'
import { ratingService } from '../../services/ratingService'
import { RatingStars } from '../../components/stores/RatingStars'
import { PageHeader } from '../../components/common/PageHeader'
import { Loader } from '../../components/common/Loader'
import { Link } from 'react-router-dom'

export function MyRatings() {
  const load = useCallback(() => ratingService.mine(), [])
  const { data, loading, error, reload } = useAsyncData(load)
  async function update(id: string, value: number) { await ratingService.update(id, value); await reload() }
  return <><PageHeader title="My ratings" subtitle="Your reviews help other people find great stores." action={<Link className="button button-primary" to="/user/stores">＋ Rate a store</Link>} />{error && <div className="alert">{error}</div>}{loading ? <Loader /> : <div className="panel table-wrap"><table><thead><tr><th>STORE</th><th>YOUR RATING</th><th>SUBMITTED</th><th>LAST UPDATED</th></tr></thead><tbody>{(data?.data ?? []).map((rating) => <tr key={rating.id}><td><b>{rating.store?.name}</b><small>{rating.store?.address}</small></td><td><RatingStars interactive value={rating.value} onSelect={(value) => void update(rating.id, value)} /></td><td>{new Date(rating.createdAt).toLocaleDateString()}</td><td>{new Date(rating.updatedAt).toLocaleDateString()}</td></tr>)}</tbody></table>{!data?.data.length && <div className="empty-state"><h3>No ratings yet</h3><p>Browse stores to leave your first rating.</p><Link className="button button-secondary" to="/user/stores">Explore stores</Link></div>}</div>}</>
}
