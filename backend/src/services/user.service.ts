import type { Role } from '@prisma/client'
import { prisma } from '../config/database.js'
import { hashPassword } from '../utils/password.js'
import { publicUser } from './auth.service.js'
import { paginationFrom } from '../utils/pagination.js'
import type { Request } from 'express'

const roles: Role[] = ['ADMIN', 'USER', 'STORE_OWNER']
export async function listUsers(req: Request) {
  const { page, pageSize } = paginationFrom(req); const q = String(req.query.q ?? '').trim()
  const role = roles.includes(req.query.role as Role) ? req.query.role as Role : undefined
  const where = { role, OR: q ? [{ name: { contains: q, mode: 'insensitive' as const } }, { email: { contains: q, mode: 'insensitive' as const } }, { address: { contains: q, mode: 'insensitive' as const } }] : undefined }
  const [total, data] = await prisma.$transaction([
    prisma.user.count({ where }),
    prisma.user.findMany({ where, select: { id: true, name: true, email: true, address: true, role: true, createdAt: true }, orderBy: { name: 'asc' }, skip: (page - 1) * pageSize, take: pageSize }),
  ])
  return { data, page, pageSize, total }
}

export async function getUser(id: string) {
  const user = await prisma.user.findUnique({ where: { id }, select: { id: true, name: true, email: true, address: true, role: true, createdAt: true, stores: { select: { id: true, name: true, ratings: { select: { value: true } } } }, ratings: { select: { id: true, value: true, store: { select: { name: true } } } } } })
  if (!user) return null
  return {
    ...user,
    stores: user.stores.map(({ ratings, ...store }) => ({
      ...store,
      averageRating: ratings.length ? Number((ratings.reduce((sum, rating) => sum + rating.value, 0) / ratings.length).toFixed(2)) : 0,
      totalRatings: ratings.length,
    })),
  }
}

export async function createUser(input: { name: string; email: string; address: string; password: string; role: Role; store?: { name: string; email: string; address: string } }) {
  const storeInput = input.store
  if (input.role === 'STORE_OWNER' && storeInput) {
    return prisma.$transaction(async (transaction) => {
      const owner = await transaction.user.create({ data: { name: input.name, email: input.email.toLowerCase(), address: input.address, role: 'STORE_OWNER', passwordHash: await hashPassword(input.password) } })
      const store = await transaction.store.create({ data: { name: storeInput.name, email: storeInput.email.toLowerCase(), address: storeInput.address, ownerId: owner.id } })
      return { user: publicUser(owner), store }
    })
  }

  const user = await prisma.user.create({ data: { name: input.name, email: input.email.toLowerCase(), address: input.address, role: input.role, passwordHash: await hashPassword(input.password) } })
  return { user: publicUser(user) }
}

export async function updateUser(id: string, input: { name?: string; email?: string; address?: string; role?: Role }) {
  const user = await prisma.user.update({ where: { id }, data: { ...input, email: input.email?.toLowerCase() } })
  return publicUser(user)
}

export async function deleteUser(id: string) {
  await prisma.$transaction(async (transaction) => {
    await transaction.store.deleteMany({ where: { ownerId: id } })
    await transaction.user.delete({ where: { id } })
  })
}
