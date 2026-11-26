export interface RatingRecord {
  id: string
  value: number
  createdAt: string
  updatedAt: string
  store?: { id?: string; name: string; address?: string }
  user?: { id?: string; name: string; email: string; address: string }
}

export interface OwnerStats {
  averageRating: number
  totalRatings: number
  fiveStarRatings: number
  totalCustomers: number
  distribution: { rating: number; count: number }[]
}
