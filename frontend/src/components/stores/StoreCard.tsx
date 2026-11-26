import type { StoreRecord } from '../../types/store.types'
import { RatingStars } from './RatingStars'

export function StoreCard({ store, onRate }: { store: StoreRecord; onRate: (storeId: string, value: number) => void }) {
  return <article className="store-card"><div className="store-cover"><div className="cover-pattern">✳</div><span className="store-category">LOCAL FAVORITE</span></div><div className="store-card-body"><div className="store-name-line"><h3>{store.name}</h3><span className="rating-score">★ {store.averageRating || '—'}</span></div><p className="store-address">⌖ &nbsp;{store.address}</p><div className="store-rating-line"><RatingStars value={Math.round(store.averageRating)} /><span>{store.totalRatings} ratings</span></div><div className="rate-controls"><span>{store.myRating ? 'Update your rating' : 'Rate this place'}</span><RatingStars interactive value={store.myRating ?? 0} onSelect={(value) => onRate(store.id, value)} /></div></div></article>
}
