import { Router } from 'express'
import { getApiWelcome, getHealth } from '../controllers/system.controller.js'

/** Root API router, mounted at /api. Feature routers are added here. */
export const apiRouter = Router()

apiRouter.get('/', getApiWelcome)
apiRouter.get('/health', getHealth)
