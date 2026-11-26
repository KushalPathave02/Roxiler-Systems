import { prisma } from '../config/database.js'

export async function adminDashboard() {
  const [totalUsers, totalStores, totalRatings, totalOwners] = await Promise.all([
    prisma.user.count(), prisma.store.count(), prisma.rating.count(), prisma.user.count({ where: { role: 'STORE_OWNER' } }),
  ])
  return { totalUsers, totalStores, totalRatings, totalOwners }
}

export async function ownerDashboard(ownerId: string) {
  const store = await prisma.store.findFirst({ where: { ownerId }, include: { ratings: { select: { value: true, userId: true } } } })
  const values = store?.ratings ?? []
  return {
    averageRating: values.length ? Number((values.reduce((sum, rating) => sum + rating.value, 0) / values.length).toFixed(2)) : 0,
    totalRatings: values.length,
    fiveStarRatings: values.filter((rating) => rating.value === 5).length,
    totalCustomers: new Set(values.map((rating) => rating.userId)).size,
    distribution: [1, 2, 3, 4, 5].map((rating) => ({ rating, count: values.filter((item) => item.value === rating).length })),
  }
}
