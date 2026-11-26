import type { Request } from 'express'

export const paginationFrom = (req: Request) => ({
  page: Math.max(1, Number(req.query.page) || 1),
  pageSize: Math.min(50, Math.max(1, Number(req.query.pageSize) || 10)),
})
