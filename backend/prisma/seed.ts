import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const name = process.env.SEED_ADMIN_NAME ?? 'RateSphere Administrator'
  const email = (process.env.SEED_ADMIN_EMAIL ?? 'admin@ratesphere.dev').toLowerCase()
  const password = process.env.SEED_ADMIN_PASSWORD ?? 'ChangeMe!123'
  const admin = await prisma.user.upsert({
    where: { email },
    update: {},
    create: { name, email, passwordHash: await bcrypt.hash(password, 12), role: 'ADMIN' },
  })

  const normalUserEmail = (process.env.SEED_USER_EMAIL ?? 'user@ratesphere.dev').toLowerCase()
  const normalUserPassword = process.env.SEED_USER_PASSWORD ?? 'UserDemo!123'
  const normalUser = await prisma.user.upsert({
    where: { email: normalUserEmail },
    update: { role: 'USER' },
    create: {
      name: process.env.SEED_USER_NAME ?? 'RateSphere Demo Customer',
      email: normalUserEmail,
      address: '100 Demo Street, Sample City',
      passwordHash: await bcrypt.hash(normalUserPassword, 12),
      role: 'USER',
    },
  })

  const ownerEmail = (process.env.SEED_OWNER_EMAIL ?? 'owner@ratesphere.dev').toLowerCase()
  const ownerPassword = process.env.SEED_OWNER_PASSWORD ?? 'OwnerDemo!123'
  const owner = await prisma.user.upsert({
    where: { email: ownerEmail },
    update: { role: 'STORE_OWNER' },
    create: {
      name: process.env.SEED_OWNER_NAME ?? 'RateSphere Demo Store Owner',
      email: ownerEmail,
      address: '200 Demo Avenue, Sample City',
      passwordHash: await bcrypt.hash(ownerPassword, 12),
      role: 'STORE_OWNER',
    },
  })

  let store = await prisma.store.findFirst({ where: { ownerId: owner.id } })
  if (!store) {
    store = await prisma.store.create({
      data: {
        name: process.env.SEED_STORE_NAME ?? 'RateSphere Demo Coffee House',
        email: process.env.SEED_STORE_EMAIL ?? 'demo-store@ratesphere.dev',
        address: '200 Demo Avenue, Sample City',
        ownerId: owner.id,
      },
    })
  }

  console.info('RateSphere demo accounts ready:')
  console.info(`ADMIN       ${admin.email} (id: ${admin.id})`)
  console.info(`USER        ${normalUser.email} (id: ${normalUser.id})`)
  console.info(`STORE_OWNER ${owner.email} (id: ${owner.id}; store: ${store.id})`)
}

main().finally(() => prisma.$disconnect())
