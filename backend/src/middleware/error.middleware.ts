import type { ErrorRequestHandler } from 'express'
import { ZodError } from 'zod'

export const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, _next) => {
  if (error instanceof ZodError) return res.status(400).json({ error: 'Validation failed', details: error.flatten().fieldErrors })
  if (typeof error === 'object' && error !== null && 'code' in error) {
    if (error.code === 'P2002') return res.status(409).json({ error: 'A record with that unique value already exists' })
    if (error.code === 'P2025') return res.status(404).json({ error: 'Record not found' })
  }
  console.error(error)
  return res.status(500).json({ error: 'Internal server error' })
}
