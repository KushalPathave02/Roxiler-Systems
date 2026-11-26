import { Router } from 'express'
import * as admin from '../controllers/admin.controller.js'
import { authenticate } from '../middleware/auth.middleware.js'
import { authorize } from '../middleware/role.middleware.js'
import { validateBody } from '../middleware/validation.middleware.js'
import { createStoreSchema, updateStoreSchema } from '../validators/store.validator.js'
import { createUserSchema, updateUserSchema } from '../validators/user.validator.js'

export const adminRoutes = Router()
adminRoutes.use(authenticate, authorize('ADMIN'))
adminRoutes.get('/users', admin.listUsers)
adminRoutes.post('/users', validateBody(createUserSchema), admin.createUser)
adminRoutes.get('/users/:id', admin.getUser)
adminRoutes.patch('/users/:id', validateBody(updateUserSchema), admin.updateUser)
adminRoutes.delete('/users/:id', admin.deleteUser)
adminRoutes.get('/stores', admin.listStores)
adminRoutes.post('/stores', validateBody(createStoreSchema), admin.createStore)
adminRoutes.patch('/stores/:id', validateBody(updateStoreSchema), admin.updateStore)
adminRoutes.delete('/stores/:id', admin.deleteStore)
