import { asyncRoute } from '../utils/asyncRoute.js'
import { adminDashboard, ownerDashboard } from '../services/dashboard.service.js'

export const admin = asyncRoute(async (_req, res) => res.json(await adminDashboard()))
export const owner = asyncRoute(async (req, res) => res.json(await ownerDashboard(req.auth!.userId)))
