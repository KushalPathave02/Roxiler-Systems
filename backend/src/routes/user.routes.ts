import { Router } from 'express'
import { storeRoutes } from './store.routes.js'
import { ratingRoutes } from './rating.routes.js'

export const userRoutes = Router()
userRoutes.use('/stores', storeRoutes)
userRoutes.use('/ratings', ratingRoutes)
