import type { Role } from './auth.types'

export interface UserRecord {
  id: string
  name: string
  email: string
  address: string
  role: Role
  createdAt?: string
}

export interface UserInput {
  name: string
  email: string
  address: string
  password: string
  role: Role
  store?: { name: string; email: string; address: string }
}
