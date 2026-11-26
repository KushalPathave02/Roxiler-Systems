import type { NextFunction, Request, Response } from 'express'
import { verifySession } from '../utils/jwt.js'

export function authenticate(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.ratesphere_session ?? req.headers.authorization?.replace(/^Bearer\s+/i, '')
  if (!token) return res.status(401).json({ error: 'Authentication required' })
  try {
    const claims = verifySession(token)
    req.auth = { userId: claims.sub, role: claims.role }
    return next()
  } catch {
    res.clearCookie('ratesphere_session', { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax' })
    return res.status(401).json({ error: 'Invalid or expired token' })
  }
}
