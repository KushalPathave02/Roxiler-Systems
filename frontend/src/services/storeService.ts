import { api } from './api'
import type { ListResponse, StoreInput, StoreRecord } from '../types/store.types'

export const storeService = {
  list(params = '') { return api<ListResponse<StoreRecord>>(`/stores${params}`) },
  adminList(params = '') { return api<ListResponse<StoreRecord>>(`/admin/stores${params}`) },
  get(id: string) { return api<StoreRecord>(`/stores/${id}`) },
  create(input: StoreInput) { return api<{ store: StoreRecord }>('/admin/stores', { method: 'POST', body: JSON.stringify(input) }) },
  update(id: string, input: Partial<StoreRecord>) { return api<{ store: StoreRecord }>(`/admin/stores/${id}`, { method: 'PATCH', body: JSON.stringify(input) }) },
  remove(id: string) { return api<void>(`/admin/stores/${id}`, { method: 'DELETE' }) },
  ownerStore() { return api<StoreRecord>('/owner/store') },
}
