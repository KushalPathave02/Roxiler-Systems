import { api } from './api'
import type { RatingRecord } from '../types/rating.types'

export const ratingService = {
  mine() { return api<{ data: RatingRecord[] }>('/ratings/my-ratings') },
  submit(storeId: string, value: number) { return api<{ data: RatingRecord }>('/ratings', { method: 'POST', body: JSON.stringify({ storeId, value }) }) },
  update(id: string, value: number) { return api<{ data: RatingRecord }>(`/ratings/${id}`, { method: 'PATCH', body: JSON.stringify({ value }) }) },
  ownerRatings() { return api<{ data: RatingRecord[] }>('/owner/ratings') },
  ownerCustomers() { return api<{ data: (RatingRecord['user'] & { rating: number; ratedAt: string })[] }>('/owner/customers') },
}
