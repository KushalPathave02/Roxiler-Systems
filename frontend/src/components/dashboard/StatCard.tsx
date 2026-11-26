export function StatCard({ label, value, icon, tone = 'lavender', foot = 'Live platform data' }: { label: string; value: string | number; icon: string; tone?: string; foot?: string }) {
  return <article className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-foot"><span className="trend">↗</span>{foot}</div></article>
}
