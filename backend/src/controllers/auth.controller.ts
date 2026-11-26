import type { Request, Response } from 'express'
import { asyncRoute } from '../utils/asyncRoute.js'
import { changePasswordSchema, loginSchema, profileSchema, registerSchema } from '../validators/auth.validator.js'
import { changeUserPassword, getCurrentUser, loginUser, registerUser, updateCurrentUser } from '../services/auth.service.js'
import { verifySession } from '../utils/jwt.js'
import { environment } from '../config/environment.js'

const cookieOptions = () => ({ httpOnly: true, secure: environment.NODE_ENV === 'production', sameSite: 'lax' as const, maxAge: 24 * 60 * 60 * 1000 })
export const register = asyncRoute(async (req, res) => {
  const result = await registerUser(registerSchema.parse(req.body))
  res.cookie('ratesphere_session', result.token, cookieOptions()).status(201).json({ user: result.user })
})
export const login = asyncRoute(async (req, res) => {
  const input = loginSchema.parse(req.body); const result = await loginUser(input.email, input.password)
  if (!result) return res.status(401).json({ error: 'Invalid email or password' })
  res.cookie('ratesphere_session', result.token, cookieOptions()).json({ user: result.user })
})
export const logout = (_req: Request, res: Response) => { res.clearCookie('ratesphere_session', cookieOptions()); res.status(204).end() }
export const me = asyncRoute(async (req, res) => {
  const token = req.cookies?.ratesphere_session ?? req.headers.authorization?.replace(/^Bearer\s+/i, '')
  if (!token) return res.json({ user: null })
  try {
    const claims = verifySession(token); const user = await getCurrentUser(claims.sub)
    if (!user) { res.clearCookie('ratesphere_session', cookieOptions()); return res.json({ user: null }) }
    return res.json({ user })
  } catch { res.clearCookie('ratesphere_session', cookieOptions()); return res.json({ user: null }) }
})
export const updateProfile = asyncRoute(async (req, res) => {
  const input = profileSchema.parse(req.body)
  res.json({ user: await updateCurrentUser(req.auth!.userId, input) })
})
export const changePassword = asyncRoute(async (req, res) => {
  const input = changePasswordSchema.parse(req.body)
  const changed = await changeUserPassword(req.auth!.userId, input.currentPassword, input.newPassword)
  if (!changed) return res.status(400).json({ error: 'Current password is incorrect' })
  res.json({ message: 'Password changed successfully' })
})
