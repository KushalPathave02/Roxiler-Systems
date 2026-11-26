import { asyncRoute } from '../utils/asyncRoute.js'
import { prisma } from '../config/database.js'
import { myRatings, ownedCustomers, ownedRatings, updateRating, upsertRating } from '../services/rating.service.js'
import { createRatingSchema, updateRatingSchema } from '../validators/rating.validator.js'

export const mine = asyncRoute(async (req, res) => res.json({ data: await myRatings(req.auth!.userId) }))
export const create = asyncRoute(async (req, res) => {
  const input = createRatingSchema.parse(req.body)
  if (!await prisma.store.findUnique({ where: { id: input.storeId }, select: { id: true } })) return res.status(404).json({ error: 'Store not found' })
  res.json({ data: await upsertRating(req.auth!.userId, input.storeId, input.value) })
})
export const update = asyncRoute(async (req, res) => {
  const input = updateRatingSchema.parse(req.body)
  const result = await updateRating(req.auth!.userId, String(req.params.id), input.value)
  if (!result) return res.status(404).json({ error: 'Rating not found' })
  res.json({ data: result })
})
export const ownerRatings = asyncRoute(async (req, res) => res.json({ data: await ownedRatings(req.auth!.userId) }))
export const ownerCustomers = asyncRoute(async (req, res) => res.json({ data: await ownedCustomers(req.auth!.userId) }))
