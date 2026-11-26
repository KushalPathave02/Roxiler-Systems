import type { Request } from 'express'
import { Prisma, type Role } from '@prisma/client'
import { prisma } from '../config/database.js'
import { hashPassword } from '../utils/password.js'
import { paginationFrom } from '../utils/pagination.js'

function aggregate<T extends { ratings: { value: number; userId?: string }[] }>(store: T, userId?: string) {
  const averageRating = store.ratings.length ? Number((store.ratings.reduce((sum, rating) => sum + rating.value, 0) / store.ratings.length).toFixed(2)) : 0
  const { ratings, owner, ...storeData } = store as T & { owner?: { name: string; email?: string; id?: string } }
  return { ...storeData, ...(owner ? { owner: { name: owner.name } } : {}), averageRating, totalRatings: ratings.length, ...(userId ? { myRating: ratings.find((rating) => rating.userId === userId)?.value ?? null } : {}) }
}

export async function listStores(req: Request, userId: string, admin = false) {
  const { page, pageSize } = paginationFrom(req); const q = String(req.query.q ?? '').trim()
  const where: Prisma.StoreWhereInput = q ? { OR: [{ name: { contains: q, mode: 'insensitive' } }, { address: { contains: q, mode: 'insensitive' } }, ...(admin ? [{ email: { contains: q, mode: 'insensitive' as const } }] : [])] } : {}
  const sortBy = ['name', 'createdAt'].includes(String(req.query.sortBy)) ? String(req.query.sortBy) : 'name'
  const sortOrder = req.query.sortOrder === 'desc' ? 'desc' : 'asc'
  const [total, stores] = await prisma.$transaction([
    prisma.store.count({ where }),
    prisma.store.findMany({ where, orderBy: { [sortBy]: sortOrder }, skip: (page - 1) * pageSize, take: pageSize, include: { owner: { select: { id: true, name: true, email: true } }, ratings: { select: { value: true, userId: true } } } }),
  ])
  return { data: stores.map((store) => aggregate(store, userId)), page, pageSize, total }
}

export async function getStore(id: string, userId: string) {
  const store = await prisma.store.findUnique({ where: { id }, include: { ratings: { select: { value: true, userId: true } }, owner: { select: { name: true } } } })
  return store ? aggregate(store, userId) : null
}

export async function createStore(input: { name: string; email: string; address: string } & ({ ownerId: string } | { ownerName: string; ownerEmail: string; ownerPassword: string })) {
  return prisma.$transaction(async (transaction) => {
    let ownerId: string
    if ('ownerId' in input) {
      const owner = await transaction.user.findUnique({ where: { id: input.ownerId }, select: { id: true, role: true } })
      if (!owner || owner.role !== 'STORE_OWNER') return null
      ownerId = owner.id
    } else {
      const owner = await transaction.user.create({ data: { name: input.ownerName, email: input.ownerEmail.toLowerCase(), role: 'STORE_OWNER' satisfies Role, passwordHash: await hashPassword(input.ownerPassword) } })
      ownerId = owner.id
    }
    return transaction.store.create({ data: { name: input.name, email: input.email.toLowerCase(), address: input.address, ownerId }, include: { owner: { select: { id: true, name: true, email: true } } } })
  })
}

export async function updateStore(id: string, input: { name?: string; email?: string; address?: string; ownerId?: string }) {
  return prisma.store.update({ where: { id }, data: { ...input, email: input.email?.toLowerCase() } })
}
export async function deleteStore(id: string) { await prisma.store.delete({ where: { id } }) }
export async function getOwnedStore(ownerId: string) { return prisma.store.findFirst({ where: { ownerId } }) }
