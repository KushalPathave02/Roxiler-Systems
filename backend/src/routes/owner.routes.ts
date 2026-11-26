import { Router } from 'express'
import * as stores from '../controllers/store.controller.js'
import * as ratings from '../controllers/rating.controller.js'
import { authenticate } from '../middleware/auth.middleware.js'
import { authorize } from '../middleware/role.middleware.js'

export const ownerRoutes = Router()
ownerRoutes.use(authenticate, authorize('STORE_OWNER'))
ownerRoutes.get('/store', stores.ownerStore)
ownerRoutes.get('/ratings', ratings.ownerRatings)
ownerRoutes.get('/customers', ratings.ownerCustomers)
