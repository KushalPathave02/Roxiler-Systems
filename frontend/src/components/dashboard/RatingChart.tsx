import type { OwnerStats } from '../../types/rating.types'

export function RatingChart({ distribution }: { distribution: OwnerStats['distribution'] }) {
  return <section className="panel distribution"><div className="distribution-head"><div><div className="eyebrow">Customer feedback</div><h3>Rating distribution</h3></div><span className="badge">All time</span></div>{distribution.map(({ rating, count }) => <div className="bar-row" key={rating}><span>{rating} <span className="gold">★</span></span><div className="bar-track"><div style={{ width: `${Math.min(100, count ? Math.max(8, count * 12) : 0)}%` }} /></div><b>{count}</b></div>)}</section>
}
