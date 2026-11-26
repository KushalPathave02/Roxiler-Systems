import { Router } from 'express'
import * as stores from '../controllers/store.controller.js'
import { authenticate } from '../middleware/auth.middleware.js'

export const storeRoutes = Router()
storeRoutes.use(authenticate)
storeRoutes.get('/', stores.list)
storeRoutes.get('/:id', stores.get)
