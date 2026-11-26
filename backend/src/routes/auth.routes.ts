import { Router } from 'express'
import * as auth from '../controllers/auth.controller.js'
import { authenticate } from '../middleware/auth.middleware.js'
import { validateBody } from '../middleware/validation.middleware.js'
import { changePasswordSchema, loginSchema, profileSchema, registerSchema } from '../validators/auth.validator.js'

export const authRoutes = Router()
authRoutes.post('/register', validateBody(registerSchema), auth.register)
authRoutes.post('/login', validateBody(loginSchema), auth.login)
authRoutes.post('/logout', auth.logout)
authRoutes.get('/me', auth.me)
authRoutes.patch('/me', authenticate, validateBody(profileSchema), auth.updateProfile)
authRoutes.patch('/change-password', authenticate, validateBody(changePasswordSchema), auth.changePassword)
