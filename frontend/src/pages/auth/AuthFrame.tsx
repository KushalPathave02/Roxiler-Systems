import type { PropsWithChildren } from 'react'
import { Link } from 'react-router-dom'

export function AuthFrame({ children, eyebrow, title, description }: PropsWithChildren<{ eyebrow: string; title: string; description: string }>) {
  return <main className="auth-shell"><section className="auth-art"><Link className="brand" to="/"><span className="brand-mark">r</span> ratesphere</Link><div className="auth-message"><span className="eyebrow">A clearer view of every experience</span><h1>Good places<br />deserve great<br /><em>ratings.</em></h1><p>Discover local favorites, share your experience, and help great businesses shine.</p><div className="auth-proof"><span className="proof-stars">★★★★★</span><span>Built on real customer experiences</span></div></div><div className="art-note">Made for better decisions <span>↗</span></div></section><section className="auth-panel"><div className="auth-card"><Link className="mobile-brand brand" to="/"><span className="brand-mark">r</span> ratesphere</Link><div className="auth-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><p>{description}</p></div>{children}</div></section></main>
}
