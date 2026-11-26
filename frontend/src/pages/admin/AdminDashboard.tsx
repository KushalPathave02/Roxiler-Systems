import { useCallback } from 'react'
import { Link } from 'react-router-dom'
import { useAsyncData } from '../../hooks/useAsyncData.ts'
import { dashboardService } from '../../services/dashboardService'
import { StatCard } from '../../components/dashboard/StatCard'
import { PageHeader } from '../../components/common/PageHeader'
import { Loader } from '../../components/common/Loader'

export function AdminDashboard() {
  const load = useCallback(() => dashboardService.admin(), [])
  const { data, loading, error } = useAsyncData(load)
  return <><PageHeader title="Platform overview" subtitle="Keep track of your growing community." action={<Link className="button button-primary" to="/admin/stores/new">＋ Add store</Link>} />{error && <div className="alert">{error}</div>}{loading && <Loader />}{data && <div className="stats-grid"> <StatCard label="Total users" value={data.totalUsers} icon="♙" /><StatCard label="Registered stores" value={data.totalStores} icon="⌂" tone="mint" /><StatCard label="Ratings submitted" value={data.totalRatings} icon="☆" tone="peach" /><StatCard label="Store owners" value={data.totalOwners} icon="♧" tone="blue" /></div>}<div className="section-title"><div><h2>Management</h2><p>Manage your platform’s people and places.</p></div></div><div className="stats-grid three"><Link className="panel action-tile" to="/admin/stores"><b>Manage stores</b><span>Review store listings and ratings →</span></Link><Link className="panel action-tile" to="/admin/users"><b>Manage users</b><span>Search accounts and roles →</span></Link><Link className="panel action-tile" to="/admin/users/new"><b>Add a user</b><span>Create user, admin, or owner accounts →</span></Link></div></>
}
