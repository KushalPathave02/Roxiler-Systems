import type { RequestHandler } from 'express'
import type { Role } from '@prisma/client'

export const authorize = (...roles: Role[]): RequestHandler => (req, res, next) => {
  if (!req.auth || !roles.includes(req.auth.role)) return res.status(403).json({ error: 'Forbidden: insufficient role' })
  return next()
}
