import { z } from 'zod'

export const createRatingSchema = z.object({ storeId: z.string().uuid(), value: z.number().int().min(1).max(5) })
export const updateRatingSchema = z.object({ value: z.number().int().min(1).max(5) })
