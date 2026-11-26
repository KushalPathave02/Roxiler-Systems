import type { NextFunction, Request, RequestHandler, Response } from 'express'
import type { ZodType } from 'zod'

export const validateBody = (schema: ZodType): RequestHandler => (req: Request, res: Response, next: NextFunction) => {
  const result = schema.safeParse(req.body)
  if (!result.success) return res.status(400).json({ error: 'Validation failed', details: result.error.flatten().fieldErrors })
  req.body = result.data
  return next()
}
