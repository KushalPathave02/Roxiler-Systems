import type { SessionUser } from '../types/auth.types'
import { api } from './api'

export const authService = {
  async me() { return api<{ user: SessionUser | null }>('/auth/me') },
  async login(email: string, password: string) { return api<{ user: SessionUser }>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }) },
  async register(values: { name: string; email: string; address: string; password: string }) { return api<{ user: SessionUser }>('/auth/register', { method: 'POST', body: JSON.stringify(values) }) },
  async logout() { return api<void>('/auth/logout', { method: 'POST' }) },
  async changePassword(currentPassword: string, newPassword: string) { return api<{ message: string }>('/auth/change-password', { method: 'PATCH', body: JSON.stringify({ currentPassword, newPassword }) }) },
  async updateProfile(values: { name: string; email: string; address: string }) { return api<{ user: SessionUser }>('/auth/me', { method: 'PATCH', body: JSON.stringify(values) }) },
}
