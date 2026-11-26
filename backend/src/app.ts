import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import helmet from 'helmet'
import { rateLimit } from 'express-rate-limit'
import { environment } from './config/environment.js'
import { errorHandler } from './middleware/error.middleware.js'
import { authRoutes } from './routes/auth.routes.js'
import { userRoutes } from './routes/user.routes.js'
import { adminRoutes } from './routes/admin.routes.js'
import { ownerRoutes } from './routes/owner.routes.js'
import { dashboardRoutes } from './routes/dashboard.routes.js'

export const app = express()
const allowedOrigins = environment.FRONTEND_URL.split(',').map((origin) => origin.trim())

app.use(helmet())
app.use(cors({
  origin(origin, callback) {
    const localDevOrigin = environment.NODE_ENV !== 'production' && /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin ?? '')
    if (!origin || allowedOrigins.includes(origin) || localDevOrigin) return callback(null, true)
    return callback(new Error('Origin is not allowed by CORS'))
  },
  credentials: true,
}))
app.use(cookieParser())
app.use(express.json({ limit: '1mb' }))
app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'RateSphere API' }))
app.use('/api/v1/auth', rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, standardHeaders: true, legacyHeaders: false }), authRoutes)
app.use('/api/v1', userRoutes)
app.use('/api/v1/admin', adminRoutes)
app.use('/api/v1/owner', ownerRoutes)
app.use('/api/v1', dashboardRoutes)
app.use(errorHandler)
