import { useCallback } from 'react'
import { useParams } from 'react-router-dom'
import { useAsyncData } from '../../hooks/useAsyncData'
import { userService } from '../../services/userService'
import { PageHeader } from '../../components/common/PageHeader'
import { Loader } from '../../components/common/Loader'
import { Link } from 'react-router-dom'

export function UserDetails() {
  const { id = '' } = useParams(); const load = useCallback(() => userService.get(id), [id]); const { data, loading, error } = useAsyncData(load)
  return <><PageHeader title="User details" subtitle="Account profile and linked RateSphere activity." action={data && <Link className="button button-primary" to={`/admin/users/${data.user.id}/edit`}>Edit user</Link>} />{loading && <Loader />}{error && <div className="alert">{error}</div>}{data && <section className="panel editor-form"><h2>{data.user.name}</h2><p>{data.user.email}</p><p>{data.user.address || 'No address provided'}</p><span className="role-pill">{data.user.role.replace('_', ' ')}</span>{data.user.role === 'STORE_OWNER' && <><h3>Store rating</h3>{data.user.stores?.length ? data.user.stores.map((store) => <p key={store.id}>{store.name} — <span className="gold">★ {store.averageRating.toFixed(2)}</span> ({store.totalRatings} ratings)</p>) : <p>No store linked to this owner.</p>}</>}{data.user.role !== 'STORE_OWNER' && <><h3>Owned stores</h3>{data.user.stores?.length ? data.user.stores.map((store) => <p key={store.id}>{store.name}</p>) : <p>No stores linked.</p>}</>}<h3>Submitted ratings</h3><p>{data.user.ratings?.length ?? 0} ratings</p></section>}</>
}
