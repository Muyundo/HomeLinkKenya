import { readFileSync } from 'node:fs'
import { PrismaMariaDb } from '@prisma/adapter-mariadb'
import { PrismaClient } from '../generated/prisma/client.js'
import { env } from './env.js'

const url = new URL(env.databaseUrl)

const LOOPBACK_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]', '::1'])

/**
 * Plain connections are allowed only for a database on this machine outside
 * production. Everything else, and production always, must use TLS.
 */
const isLocalDevelopment = !env.isProduction && LOOPBACK_HOSTS.has(url.hostname)

/**
 * TLS settings for non-local or production connections. The server
 * certificate is always verified against the system CAs, or DATABASE_SSL_CA
 * when set; there is deliberately no option to skip verification.
 */
function tlsOptions(): { rejectUnauthorized: true; ca?: string } {
  return {
    rejectUnauthorized: true,
    ...(env.databaseSslCa && { ca: readFileSync(env.databaseSslCa, 'utf8') }),
  }
}

// Prisma 7 talks to MySQL through a driver adapter; the MariaDB driver is
// MySQL-compatible. Connections are opened lazily on the first query.
const adapter = new PrismaMariaDb({
  host: url.hostname,
  port: url.port ? Number(url.port) : 3306,
  user: decodeURIComponent(url.username),
  password: decodeURIComponent(url.password),
  database: url.pathname.slice(1),
  ...(isLocalDevelopment
    ? {
        // MySQL 8's default login (caching_sha2_password) needs the server's
        // public key on an unencrypted connection. Acceptable only on this
        // machine: over a network the key could be swapped in transit.
        allowPublicKeyRetrieval: true,
      }
    : {
        ssl: tlsOptions(),
        allowPublicKeyRetrieval: false,
      }),
})

/**
 * The application's single Prisma Client. Import it from services only;
 * controllers should not query the database directly.
 */
export const prisma = new PrismaClient({
  adapter,
  log: env.isProduction ? ['error'] : ['warn', 'error'],
})

/** Closes the connection pool. Call once on shutdown. */
export async function disconnectDatabase(): Promise<void> {
  await prisma.$disconnect()
}
