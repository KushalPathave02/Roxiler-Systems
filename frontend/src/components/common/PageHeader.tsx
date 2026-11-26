import type { ReactNode } from 'react'

const pageRenderedAt = new Date()

export function PageHeader({ title, subtitle, action }: { title: string; subtitle: string; action?: ReactNode }) {
  return <div className="page-heading"><div><div className="eyebrow">{pageRenderedAt.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</div><h1>{title}</h1><p>{subtitle}</p></div>{action}</div>
}
