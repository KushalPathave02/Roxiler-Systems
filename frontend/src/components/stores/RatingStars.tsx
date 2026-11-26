export function RatingStars({ value = 0, interactive = false, onSelect }: { value?: number; interactive?: boolean; onSelect?: (value: number) => void }) {
  return <span className="rating-stars" role={interactive ? 'group' : 'img'} aria-label={`${value} out of 5 stars`}>{[1, 2, 3, 4, 5].map((star) => interactive ? <button type="button" key={star} aria-label={`Rate ${star} stars`} className={star <= value ? 'selected' : ''} onClick={() => onSelect?.(star)}>★</button> : <span key={star} className={star <= value ? 'gold' : 'muted'}>★</span>)}</span>
}
