import type { Role } from '../types/auth.types'

export const roleHomes: Record<Role, string> = {
  ADMIN: '/admin',
  USER: '/user',
  STORE_OWNER: '/owner',
}

export const roleNames: Record<Role, string> = {
  ADMIN: 'Administrator',
  USER: 'Normal user',
  STORE_OWNER: 'Store owner',
}

export const passwordPattern = /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/
export const validateName = (name: string) => name.trim().length >= 20 && name.trim().length <= 60
