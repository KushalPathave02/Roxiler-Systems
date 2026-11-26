import { describe, expect, it } from 'vitest'
import { loginSchema, registerSchema } from '../src/validators/auth.validator.js'

describe('authentication validation', () => {
  it('accepts a valid registration payload and defaults address', () => {
    const result = registerSchema.safeParse({ name: 'Kushal Bhoraji Pathave Developer', email: 'person@example.test', password: 'StrongPass!1' })
    expect(result.success).toBe(true)
    if (result.success) expect(result.data.address).toBe('')
  })
  it('rejects short names and passwords without the required symbol', () => {
    expect(registerSchema.safeParse({ name: 'Short Name', email: 'person@example.test', password: 'StrongPass1' }).success).toBe(false)
    expect(registerSchema.safeParse({ name: 'A Properly Long Registered User Name', email: 'person@example.test', password: 'Password123' }).success).toBe(false)
  })
  it('accepts a valid login payload', () => {
    expect(loginSchema.safeParse({ email: 'person@example.test', password: 'anything' }).success).toBe(true)
  })
})
