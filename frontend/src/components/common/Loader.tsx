export function Loader({ label = 'Loading…' }: { label?: string }) {
  return <div className="loading" role="status" aria-live="polite">{label}</div>
}
