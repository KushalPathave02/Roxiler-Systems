import { useCallback } from 'react'
import { useAsyncData } from '../../hooks/useAsyncData'
import { ratingService } from '../../services/ratingService'
import { PageHeader } from '../../components/common/PageHeader'
import { Loader } from '../../components/common/Loader'

export function CustomerList() {
  const load = useCallback(() => ratingService.ownerCustomers(), [])
  const { data, loading, error } = useAsyncData(load)
  return <><PageHeader title="Customer list" subtitle="People who have submitted a rating for your store." />{error && <div className="alert">{error}</div>}{loading ? <Loader /> : <div className="panel table-wrap"><table><thead><tr><th>CUSTOMER</th><th>EMAIL</th><th>ADDRESS</th><th>RATING</th><th>RATED ON</th></tr></thead><tbody>{(data?.data ?? []).map((customer) => <tr key={`${customer.id}-${customer.ratedAt}`}><td>{customer.name}</td><td>{customer.email}</td><td>{customer.address}</td><td><span className="gold">{'★'.repeat(customer.rating)}</span></td><td>{new Date(customer.ratedAt).toLocaleDateString()}</td></tr>)}</tbody></table>{!data?.data.length && <div className="empty-state"><h3>No customers yet</h3><p>Customers appear after their first rating.</p></div>}</div>}</>
}
