/**
 * Database connectivity check: `npm run db:check`.
 * Connects with DATABASE_URL, reports what it reached, and exits non-zero
 * on failure. Prints no credentials.
 */
import { disconnectDatabase, prisma } from '../config/database.js'

interface ConnectionInfo {
  database: string | null
  user: string
  version: string
  charset: string | null
  collation: string | null
  tlsCipher: string | null
}

async function main(): Promise<void> {
  const [info] = await prisma.$queryRaw<ConnectionInfo[]>`
    SELECT
      DATABASE() AS \`database\`,
      CURRENT_USER() AS user,
      VERSION() AS version,
      s.DEFAULT_CHARACTER_SET_NAME AS charset,
      s.DEFAULT_COLLATION_NAME AS collation,
      (SELECT VARIABLE_VALUE FROM performance_schema.session_status
        WHERE VARIABLE_NAME = 'Ssl_cipher') AS tlsCipher
    FROM information_schema.SCHEMATA s
    WHERE s.SCHEMA_NAME = DATABASE()
  `

  if (!info?.database) {
    throw new Error('Connected, but the configured database was not found.')
  }

  console.log('Database connection OK')
  console.log(`  database:  ${info.database}`)
  console.log(`  user:      ${info.user}`)
  console.log(`  MySQL:     ${info.version}`)
  console.log(`  charset:   ${info.charset} / ${info.collation}`)
  console.log(`  TLS:       ${info.tlsCipher || 'not encrypted (local only)'}`)
}

try {
  await main()
} catch (error) {
  console.error('Database connection FAILED')
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
} finally {
  await disconnectDatabase()
}
