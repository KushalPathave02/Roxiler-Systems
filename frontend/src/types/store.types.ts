export interface StoreRecord {
  id: string
  name: string
  email: string
  address: string
  ownerId?: string
  owner?: { id?: string; name: string; email?: string }
  averageRating: number
  totalRatings: number
  myRating: number | null
}

export interface StoreInput {
  name: string
  email: string
  address: string
  ownerId?: string
  ownerName?: string
  ownerEmail?: string
  ownerPassword?: string
}

export interface ListResponse<T> {
  data: T[]
  page: number
  pageSize: number
  total: number
}
