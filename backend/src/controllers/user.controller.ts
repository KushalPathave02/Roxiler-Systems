import { asyncRoute } from '../utils/asyncRoute.js'
import { createUserSchema, updateUserSchema } from '../validators/user.validator.js'
import { createUser, deleteUser, getUser, listUsers, updateUser } from '../services/user.service.js'

export const list = asyncRoute(async (req, res) => res.json(await listUsers(req)))
export const get = asyncRoute(async (req, res) => {
  const user = await getUser(String(req.params.id))
  if (!user) return res.status(404).json({ error: 'User not found' })
  return res.json({ user })
})
export const create = asyncRoute(async (req, res) => res.status(201).json(await createUser(createUserSchema.parse(req.body))))
export const update = asyncRoute(async (req, res) => {
  const id = String(req.params.id)
  const input = updateUserSchema.parse(req.body)
  const existing = await getUser(id)
  if (!existing) return res.status(404).json({ error: 'User not found' })
  if (input.role === 'STORE_OWNER' && existing.role !== 'STORE_OWNER') return res.status(400).json({ error: 'Create a store owner from Add user and provide store details so the store is linked automatically.' })
  if (existing.role === 'STORE_OWNER' && input.role && input.role !== 'STORE_OWNER' && existing.stores.length > 0) return res.status(400).json({ error: 'This user owns a store. Reassign or delete the store before changing the owner role.' })
  return res.json({ user: await updateUser(id, input) })
})
export const remove = asyncRoute(async (req, res) => {
  const id = String(req.params.id)
  if (id === req.auth!.userId) return res.status(400).json({ error: 'You cannot delete your own administrator account.' })
  await deleteUser(id)
  res.status(204).end()
})

