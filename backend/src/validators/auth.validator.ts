import { z } from 'zod'

export const passwordSchema = z.string().regex(/^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/, 'Use 8–16 characters with an uppercase letter and a special character')
export const roleSchema = z.enum(['ADMIN', 'USER', 'STORE_OWNER'])
export const registerSchema = z.object({ name: z.string().trim().min(20).max(60), email: z.string().trim().email().max(255), address: z.string().max(400).default(''), password: passwordSchema })
export const loginSchema = z.object({ email: z.string().trim().email(), password: z.string().min(1) })
export const changePasswordSchema = z.object({ currentPassword: z.string(), newPassword: passwordSchema })
export const profileSchema = z.object({ name: z.string().trim().min(20).max(60), email: z.string().trim().email().max(255), address: z.string().max(400) })
