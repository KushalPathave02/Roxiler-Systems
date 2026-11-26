import { describe, expect, it } from 'vitest'
import { createUserSchema, updateUserSchema } from '../src/validators/user.validator.js'

describe('user validation', () => {
  it('accepts a valid normal user account', () => {
    const parsed = createUserSchema.safeParse({ name: 'A Store Owner Account Name', email: 'owner@example.test', password: 'StrongPass!1', role: 'USER' })
    expect(parsed.success).toBe(true)
  })
  it('does not allow invalid roles or short name updates', () => {
    expect(createUserSchema.safeParse({ name: 'A Store Owner Account Name', email: 'owner@example.test', password: 'StrongPass!1', role: 'SUPERADMIN' }).success).toBe(false)
    expect(updateUserSchema.safeParse({ name: 'Tiny' }).success).toBe(false)
  })
  it('requires store details when creating a store owner account', () => {
    expect(createUserSchema.safeParse({ name: 'A Store Owner Account Name', email: 'owner@example.test', password: 'StrongPass!1', role: 'STORE_OWNER' }).success).toBe(false)
    expect(createUserSchema.safeParse({ name: 'A Store Owner Account Name', email: 'owner@example.test', password: 'StrongPass!1', role: 'STORE_OWNER', store: { name: 'Neighborhood Books', email: 'store@example.test', address: 'Main Street' } }).success).toBe(true)
  })
})
