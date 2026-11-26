import { Link } from 'react-router-dom'
import type { StoreRecord } from '../../types/store.types'

export function StoreTable({ stores, onDelete }: { stores: StoreRecord[]; onDelete?: (store: StoreRecord) => void }) {
  return <div className="panel table-wrap"><table><thead><tr><th>STORE</th><th>EMAIL</th><th>OWNER</th><th>AVERAGE</th><th>RATINGS</th>{onDelete && <th>ACTIONS</th>}</tr></thead><tbody>{stores.map((store) => <tr key={store.id}><td><b>{store.name}</b><small>{store.address}</small></td><td>{store.email}</td><td>{store.owner?.name ?? '—'}</td><td><span className="gold">★</span> {store.averageRating.toFixed(2)}</td><td>{store.totalRatings}</td>{onDelete && <td><Link className="text-button" to={`/admin/stores/${store.id}/edit`}>Edit</Link><button className="text-button danger-text" onClick={() => onDelete(store)}>Delete</button></td>}</tr>)}</tbody></table>{stores.length === 0 && <div className="empty-state"><h3>No stores yet</h3><p>Create a store to get started.</p></div>}</div>
}
