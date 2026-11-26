import { useCallback } from 'react'
import { useAsyncData } from '../../hooks/useAsyncData'
import { ratingService } from '../../services/ratingService'
import { PageHeader } from '../../components/common/PageHeader'
import { Loader } from '../../components/common/Loader'
import { RatingStars } from '../../components/stores/RatingStars'

export function StoreRatings() {
  const load = useCallback(() => ratingService.ownerRatings(), [])
  const { data, loading, error } = useAsyncData(load)
  return <><PageHeader title="Customer ratings" subtitle="Ratings and customer details for your store." />{error && <div className="alert">{error}</div>}{loading ? <Loader /> : <div className="panel table-wrap"><table><thead><tr><th>CUSTOMER</th><th>EMAIL</th><th>ADDRESS</th><th>RATING</th><th>SUBMITTED</th></tr></thead><tbody>{(data?.data ?? []).map((rating) => <tr key={rating.id}><td>{rating.user?.name}</td><td>{rating.user?.email}</td><td>{rating.user?.address}</td><td><RatingStars value={rating.value} /></td><td>{new Date(rating.createdAt).toLocaleDateString()}</td></tr>)}</tbody></table>{!data?.data.length && <div className="empty-state"><h3>No ratings received yet</h3><p>Customer reviews will appear here.</p></div>}</div>}</>
}
