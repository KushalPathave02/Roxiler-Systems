import { describe, expect, it } from 'vitest'
import { createRatingSchema, updateRatingSchema } from '../src/validators/rating.validator.js'

const storeId = 'c9f756c7-b7b8-4ef0-bfde-db1243456d65'

describe('rating validation', () => {
  it('accepts integer ratings from one through five', () => {
    for (let value = 1; value <= 5; value += 1) expect(createRatingSchema.safeParse({ storeId, value }).success).toBe(true)
  })
  it('rejects out-of-range and non-integer ratings', () => {
    expect(createRatingSchema.safeParse({ storeId, value: 0 }).success).toBe(false)
    expect(createRatingSchema.safeParse({ storeId, value: 6 }).success).toBe(false)
    expect(updateRatingSchema.safeParse({ value: 2.5 }).success).toBe(false)
  })
})
