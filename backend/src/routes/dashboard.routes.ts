import { Router } from 'express'
import { admin, owner } from '../controllers/dashboard.controller.js'
import { authenticate } from '../middleware/auth.middleware.js'
import { authorize } from '../middleware/role.middleware.js'

export const dashboardRoutes = Router()
dashboardRoutes.get('/admin/dashboard', authenticate, authorize('ADMIN'), admin)
dashboardRoutes.get('/owner/dashboard', authenticate, authorize('STORE_OWNER'), owner)
