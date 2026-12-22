import cors from 'cors'
import express from 'express'
import { env } from './config/env.js'
import { errorHandler } from './middleware/errorHandler.js'
import { notFound } from './middleware/notFound.js'
import { requestLogger } from './middleware/requestLogger.js'
import { apiRouter } from './routes/index.js'

/** Builds the Express application. Startup lives in server.ts. */
export function createApp(): express.Express {
  const app = express()

  app.disable('x-powered-by')

  app.use(requestLogger)
  app.use(cors({ origin: env.clientUrl }))
  app.use(express.json())

  app.use('/api', apiRouter)

  app.use(notFound)
  app.use(errorHandler)

  return app
}
