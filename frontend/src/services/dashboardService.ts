import { api } from './api'
import type { OwnerStats } from '../types/rating.types'

export interface AdminStats { totalUsers: number; totalStores: number; totalRatings: number; totalOwners: number }
export const dashboardService = {
  admin() { return api<AdminStats>('/admin/dashboard') },
  owner() { return api<OwnerStats>('/owner/dashboard') },
}
