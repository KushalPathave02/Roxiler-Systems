import jwt, { type SignOptions } from 'jsonwebtoken'
import type { Role } from '@prisma/client'
import { environment } from '../config/environment.js'

export interface SessionClaims { sub: string; role: Role }
export const signSession = (userId: string, role: Role) => jwt.sign({ role }, environment.JWT_SECRET, { subject: userId, expiresIn: environment.JWT_EXPIRES_IN as SignOptions['expiresIn'] })
export const verifySession = (token: string) => jwt.verify(token, environment.JWT_SECRET) as SessionClaims
