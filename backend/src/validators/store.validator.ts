import { z } from 'zod'
import { passwordSchema } from './auth.validator.js'

const storeDetailsSchema = z.object({ name: z.string().trim().min(1).max(255), email: z.string().trim().email().max(255), address: z.string().trim().min(1).max(400) })
const newOwnerSchema = z.object({ ownerName: z.string().trim().min(20).max(60), ownerEmail: z.string().trim().email().max(255), ownerPassword: passwordSchema })
const existingOwnerSchema = z.object({ ownerId: z.string().uuid() })
export const createStoreSchema = storeDetailsSchema.and(z.union([newOwnerSchema, existingOwnerSchema]))
export const updateStoreSchema = z.object({ name: z.string().trim().min(1).max(255).optional(), email: z.string().trim().email().max(255).optional(), address: z.string().trim().min(1).max(400).optional(), ownerId: z.string().uuid().optional() })
