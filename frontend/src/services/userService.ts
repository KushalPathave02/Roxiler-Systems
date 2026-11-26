import { api } from './api'
import type { ListResponse } from '../types/store.types'
import type { UserInput, UserRecord } from '../types/user.types'

export const userService = {
  list(params = '') { return api<ListResponse<UserRecord>>(`/admin/users${params}`) },
  get(id: string) { return api<{ user: UserRecord & { stores?: { id: string; name: string; averageRating: number; totalRatings: number }[]; ratings?: unknown[] } }>(`/admin/users/${id}`) },
  create(input: UserInput) { return api<{ user: UserRecord; store?: import('../types/store.types').StoreRecord }>('/admin/users', { method: 'POST', body: JSON.stringify(input) }) },
  update(id: string, input: Partial<UserRecord>) { return api<{ user: UserRecord }>(`/admin/users/${id}`, { method: 'PATCH', body: JSON.stringify(input) }) },
  remove(id: string) { return api<void>(`/admin/users/${id}`, { method: 'DELETE' }) },
}
