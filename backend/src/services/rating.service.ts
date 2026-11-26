import { prisma } from '../config/database.js'

export async function myRatings(userId: string) {
  return prisma.rating.findMany({ where: { userId }, include: { store: { select: { name: true, address: true } } }, orderBy: { updatedAt: 'desc' } })
}
export async function upsertRating(userId: string, storeId: string, value: number) {
  return prisma.rating.upsert({ where: { userId_storeId: { userId, storeId } }, create: { userId, storeId, value }, update: { value } })
}
export async function updateRating(userId: string, ratingId: string, value: number) {
  const existing = await prisma.rating.findUnique({ where: { id: ratingId } })
  if (!existing || existing.userId !== userId) return null
  return prisma.rating.update({ where: { id: ratingId }, data: { value } })
}
async function ownStore(ownerId: string) { return prisma.store.findFirst({ where: { ownerId }, select: { id: true } }) }
export async function ownedRatings(ownerId: string) {
  const store = await ownStore(ownerId)
  if (!store) return []
  return prisma.rating.findMany({ where: { storeId: store.id }, include: { user: { select: { name: true, email: true, address: true } } }, orderBy: { createdAt: 'desc' } })
}
export async function ownedCustomers(ownerId: string) {
  const store = await ownStore(ownerId)
  if (!store) return []
  const ratings = await prisma.rating.findMany({ where: { storeId: store.id }, include: { user: { select: { id: true, name: true, email: true, address: true } } }, orderBy: { createdAt: 'desc' } })
  return ratings.map(({ user, value, createdAt }) => ({ ...user, rating: value, ratedAt: createdAt }))
}
