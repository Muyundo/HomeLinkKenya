import type { Request, Response } from 'express'
import { env } from '../config/env.js'

export function getApiWelcome(_req: Request, res: Response): void {
  res.status(200).json({
    status: 'success',
    message: 'Welcome to HomeLink Kenya API',
  })
}

export function getHealth(_req: Request, res: Response): void {
  res.status(200).json({
    status: 'success',
    message: 'HomeLink API is running',
    environment: env.nodeEnv,
  })
}
