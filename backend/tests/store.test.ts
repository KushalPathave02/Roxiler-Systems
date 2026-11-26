import { describe, expect, it } from 'vitest'
import { createStoreSchema, updateStoreSchema } from '../src/validators/store.validator.js'

describe('store validation', () => {
  it('requires an owner account with valid credentials on store creation', () => {
    const parsed = createStoreSchema.safeParse({ name: 'Neighborhood Books', email: 'store@example.test', address: 'Main Street', ownerName: 'A Store Owner Account Name', ownerEmail: 'owner@example.test', ownerPassword: 'StrongPass!1' })
    expect(parsed.success).toBe(true)
  })
  it('rejects malformed email and overlong address updates', () => {
    expect(createStoreSchema.safeParse({ name: 'Shop', email: 'bad', address: 'Street', ownerName: 'A Store Owner Account Name', ownerEmail: 'owner@example.test', ownerPassword: 'StrongPass!1' }).success).toBe(false)
    expect(updateStoreSchema.safeParse({ address: 'x'.repeat(401) }).success).toBe(false)
  })
  it('can link a store to an existing owner without creating another owner account', () => {
    const parsed = createStoreSchema.safeParse({ name: 'Neighborhood Books', email: 'store@example.test', address: 'Main Street', ownerId: 'c9f756c7-b7b8-4ef0-bfde-db1243456d65' })
    expect(parsed.success).toBe(true)
  })
})
