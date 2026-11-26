import { useCallback } from 'react'
import { useAsyncData } from '../../hooks/useAsyncData'
import { dashboardService } from '../../services/dashboardService'
import { ratingService } from '../../services/ratingService'
import { StatCard } from '../../components/dashboard/StatCard'
import { RatingChart } from '../../components/dashboard/RatingChart'
import { RecentActivity } from '../../components/dashboard/RecentActivity'
import { PageHeader } from '../../components/common/PageHeader'
import { Loader } from '../../components/common/Loader'
import { Link } from 'react-router-dom'

export function OwnerDashboard() {
  const loadStats = useCallback(() => dashboardService.owner(), [])
  const loadActivity = useCallback(() => ratingService.ownerRatings(), [])
  const stats = useAsyncData(loadStats)
  const activity = useAsyncData(loadActivity)
  return <><PageHeader title="Your store overview" subtitle="Track customer feedback and store performance." action={<Link className="button button-secondary" to="/owner/ratings">View ratings →</Link>} />{stats.error && <div className="alert">{stats.error}</div>}{stats.loading ? <Loader /> : stats.data && <><div className="stats-grid"><StatCard label="Average rating" value={stats.data.averageRating.toFixed(2)} icon="☆" /><StatCard label="Total ratings" value={stats.data.totalRatings} icon="▤" tone="mint" /><StatCard label="5-star ratings" value={stats.data.fiveStarRatings} icon="✦" tone="peach" /><StatCard label="Unique customers" value={stats.data.totalCustomers} icon="♙" tone="blue" /></div><RatingChart distribution={stats.data.distribution} /></> }<div className="section-title"><div><h2>Recent customer activity</h2><p>Newest feedback for your store.</p></div></div>{activity.loading ? <Loader /> : activity.data && <RecentActivity ratings={activity.data.data} />}{activity.error && <div className="alert">{activity.error}</div>}</>
}
