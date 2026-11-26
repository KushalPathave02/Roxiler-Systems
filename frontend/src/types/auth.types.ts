export type Role = 'ADMIN' | 'USER' | 'STORE_OWNER'

export interface SessionUser {
  id: string
  name: string
  email: string
  role: Role
  address?: string
}

export interface AuthContextValue {
  user: SessionUser | null
  ready: boolean
  login(email: string, password: string): Promise<SessionUser>
  register(values: { name: string; email: string; address: string; password: string }): Promise<SessionUser>
  logout(): Promise<void>
  refreshUser(): Promise<void>
}
