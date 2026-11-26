import type { Role } from '@prisma/client'
import { prisma } from '../config/database.js'
import { hashPassword, verifyPassword } from '../utils/password.js'
import { signSession } from '../utils/jwt.js'

export const publicUser = <T extends { passwordHash: string }>(user: T) => {
  const { passwordHash: _passwordHash, ...safe } = user
  return safe
}

export async function registerUser(input: { name: string; email: string; address: string; password: string }) {
  const { password, ...userData } = input
  const user = await prisma.user.create({ data: { ...userData, email: input.email.toLowerCase(), passwordHash: await hashPassword(password) } })
  return { user: publicUser(user), token: signSession(user.id, user.role) }
}

export async function loginUser(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } })
  if (!user || !(await verifyPassword(password, user.passwordHash))) return null
  return { user: publicUser(user), token: signSession(user.id, user.role) }
}

export async function getCurrentUser(id: string) {
  const user = await prisma.user.findUnique({ where: { id } })
  return user ? publicUser(user) : null
}

export async function updateCurrentUser(id: string, input: { name: string; email: string; address: string }) {
  const user = await prisma.user.update({ where: { id }, data: { ...input, email: input.email.toLowerCase() } })
  return publicUser(user)
}

export async function changeUserPassword(id: string, currentPassword: string, newPassword: string) {
  const user = await prisma.user.findUniqueOrThrow({ where: { id } })
  if (!(await verifyPassword(currentPassword, user.passwordHash))) return false
  await prisma.user.update({ where: { id }, data: { passwordHash: await hashPassword(newPassword) } })
  return true
}

export async function createManagedUser(input: { name: string; email: string; address: string; password: string; role: Role }) {
  const user = await prisma.user.create({ data: { name: input.name, email: input.email.toLowerCase(), address: input.address, role: input.role, passwordHash: await hashPassword(input.password) } })
  return publicUser(user)
}
