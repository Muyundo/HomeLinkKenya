import type { NextFunction, Request, Response } from 'express'
import { env } from '../config/env.js'
import { AppError } from '../utils/AppError.js'

export interface ErrorResponseBody {
  status: 'error'
  message: string
  stack?: string
}

/**
 * Reads a client-error status (4xx) set by Express or its body parser,
 * such as 400 for malformed JSON.
 */
function getClientErrorStatus(err: unknown): number | undefined {
  if (typeof err !== 'object' || err === null) return undefined
  const { status, statusCode } = err as {
    status?: unknown
    statusCode?: unknown
  }
  const code = typeof status === 'number' ? status : statusCode
  return typeof code === 'number' && code >= 400 && code < 500
    ? code
    : undefined
}

/** Central error handler: every error leaves the API in the same JSON shape. */
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  next: NextFunction,
): void {
  // If a response is already streaming, let Express close the connection.
  if (res.headersSent) {
    next(err)
    return
  }

  const statusCode =
    err instanceof AppError
      ? err.statusCode
      : (getClientErrorStatus(err) ?? 500)

  if (statusCode >= 500) {
    console.error(err)
  }

  const message =
    statusCode >= 500 && env.isProduction
      ? 'Internal server error'
      : err instanceof Error
        ? err.message
        : 'Internal server error'

  const body: ErrorResponseBody = { status: 'error', message }
  // Stack traces help debug unexpected failures; never sent in production.
  if (
    statusCode >= 500 &&
    !env.isProduction &&
    err instanceof Error &&
    err.stack
  ) {
    body.stack = err.stack
  }

  res.status(statusCode).json(body)
}
