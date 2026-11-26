import { z } from 'zod'
import { passwordSchema, roleSchema } from './auth.validator.js'

const managedStoreSchema = z.object({ name: z.string().trim().min(1).max(255), email: z.string().trim().email().max(255), address: z.string().trim().min(1).max(400) })

export const createUserSchema = z.object({
	name: z.string().trim().min(20).max(60),
	email: z.string().trim().email().max(255),
	address: z.string().max(400).default(''),
	password: passwordSchema,
	role: roleSchema.default('USER'),
	store: managedStoreSchema.optional(),
}).superRefine((input, context) => {
	if (input.role === 'STORE_OWNER' && !input.store) {
		context.addIssue({ code: 'custom', path: ['store'], message: 'Store name, email and address are required for a store owner.' })
	}
	if (input.role !== 'STORE_OWNER' && input.store) {
		context.addIssue({ code: 'custom', path: ['store'], message: 'Only store-owner accounts can be created with a store.' })
	}
})
export const updateUserSchema = z.object({ name: z.string().trim().min(20).max(60).optional(), email: z.string().trim().email().max(255).optional(), address: z.string().max(400).optional(), role: roleSchema.optional() })
