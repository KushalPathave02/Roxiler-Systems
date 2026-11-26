import { asyncRoute } from '../utils/asyncRoute.js'
import { createStore, deleteStore, getOwnedStore, getStore, listStores, updateStore } from '../services/store.service.js'
import { prisma } from '../config/database.js'
import { createStoreSchema, updateStoreSchema } from '../validators/store.validator.js'

export const list = asyncRoute(async (req, res) => res.json(await listStores(req, req.auth!.userId)))
export const get = asyncRoute(async (req, res) => {
  const store = await getStore(String(req.params.id), req.auth!.userId)
  if (!store) return res.status(404).json({ error: 'Store not found' })
  return res.json(store)
})
export const adminList = asyncRoute(async (req, res) => res.json(await listStores(req, req.auth!.userId, true)))
export const adminCreate = asyncRoute(async (req, res) => {
  const store = await createStore(createStoreSchema.parse(req.body))
  if (!store) return res.status(400).json({ error: 'Select an existing store-owner account or provide new owner details.' })
  res.status(201).json({ store })
})
export const adminUpdate = asyncRoute(async (req, res) => {
  const store = await updateStore(String(req.params.id), updateStoreSchema.parse(req.body))
  res.json({ store })
})
export const adminDelete = asyncRoute(async (req, res) => {
  await deleteStore(String(req.params.id)); res.status(204).end()
})
export const ownerStore = asyncRoute(async (req, res) => {
  const store = await getOwnedStore(req.auth!.userId)
  if (!store) return res.status(404).json({ error: 'No store is assigned to this owner' })
  const ratings = await prisma.rating.findMany({ where: { storeId: store.id }, select: { value: true } })
  const averageRating = ratings.length ? Number((ratings.reduce((sum, item) => sum + item.value, 0) / ratings.length).toFixed(2)) : 0
  return res.json({ ...store, averageRating, totalRatings: ratings.length })
})
