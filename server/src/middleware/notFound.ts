import type { NextFunction, Request, Response } from 'express'
import { AppError } from '../utils/AppError.js'

/** Turns any request that no route handled into a 404 error. */
export function notFound(
  req: Request,
  _res: Response,
  next: NextFunction,
): void {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404))
}
