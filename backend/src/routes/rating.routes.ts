import { Router } from 'express'
import * as ratings from '../controllers/rating.controller.js'
import { authenticate } from '../middleware/auth.middleware.js'
import { authorize } from '../middleware/role.middleware.js'
import { validateBody } from '../middleware/validation.middleware.js'
import { createRatingSchema, updateRatingSchema } from '../validators/rating.validator.js'

export const ratingRoutes = Router()
ratingRoutes.use(authenticate, authorize('USER'))
ratingRoutes.get('/my-ratings', ratings.mine)
ratingRoutes.post('/', validateBody(createRatingSchema), ratings.create)
ratingRoutes.patch('/:id', validateBody(updateRatingSchema), ratings.update)
