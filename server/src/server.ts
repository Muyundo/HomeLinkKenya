import { createApp } from './app.js'
// Loaded for its startup validation: invalid business rules stop the server.
import './config/businessRules.js'
import { disconnectDatabase } from './config/database.js'
import { env } from './config/env.js'

const app = createApp()

// Express 5 calls this callback on startup failure too, passing the error.
const server = app.listen(env.port, (error?: Error) => {
  if (error) {
    if ((error as NodeJS.ErrnoException).code === 'EADDRINUSE') {
      console.error(
        `Port ${env.port} is already in use. Free it or set a different PORT in server/.env.`,
      )
    } else {
      console.error(error)
    }
    process.exit(1)
  }

  console.log(
    `HomeLink API listening on http://localhost:${env.port} (${env.nodeEnv})`,
  )
})

function shutdown(signal: NodeJS.Signals): void {
  console.log(`${signal} received, closing server.`)
  server.close(() => {
    disconnectDatabase()
      .catch((error: unknown) => console.error(error))
      .finally(() => process.exit(0))
  })
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
