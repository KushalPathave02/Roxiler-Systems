import type { RatingRecord } from '../../types/rating.types'

export function RecentActivity({ ratings }: { ratings: RatingRecord[] }) {
  return <section className="panel table-wrap"><table><thead><tr><th>RECENT CUSTOMER</th><th>STORE</th><th>RATING</th><th>DATE</th></tr></thead><tbody>{ratings.slice(0, 5).map((rating) => <tr key={rating.id}><td>{rating.user?.name ?? 'Customer'}</td><td>{rating.store?.name ?? 'Your store'}</td><td><span className="gold">{'★'.repeat(rating.value)}</span></td><td>{new Date(rating.createdAt).toLocaleDateString()}</td></tr>)}</tbody></table>{ratings.length === 0 && <div className="empty-state"><h3>No recent ratings</h3><p>Customer ratings will show here.</p></div>}</section>
}
