import { Link } from 'react-router-dom'
import type { UserRecord } from '../../types/user.types'

export function UserTable({ users, onDelete }: { users: UserRecord[]; onDelete: (user: UserRecord) => void }) {
  return <div className="panel table-wrap"><table><thead><tr><th>NAME</th><th>EMAIL</th><th>ADDRESS</th><th>ROLE</th><th>ACTIONS</th></tr></thead><tbody>{users.map((user) => <tr key={user.id}><td><b>{user.name}</b></td><td>{user.email}</td><td>{user.address || '—'}</td><td><span className="role-pill">{user.role.replace('_', ' ')}</span></td><td><Link className="text-button" to={`/admin/users/${user.id}`}>Details</Link><Link className="text-button" to={`/admin/users/${user.id}/edit`}>Edit</Link><button className="text-button danger-text" onClick={() => onDelete(user)}>Delete</button></td></tr>)}</tbody></table>{users.length === 0 && <div className="empty-state"><h3>No users found</h3><p>Adjust your search or add an account.</p></div>}</div>
}
