const NODE_ENVIRONMENTS = ['development', 'production', 'test'] as const

export type NodeEnvironment = (typeof NODE_ENVIRONMENTS)[number]

export interface EnvConfig {
  port: number
  nodeEnv: NodeEnvironment
  clientUrl: string
  databaseUrl: string
  /** Optional path to a CA certificate for verifying the database's TLS certificate. */
  databaseSslCa: string | undefined
  isProduction: boolean
}

// Load server/.env when present. In hosted environments variables are
// usually injected directly, so a missing file is not an error.
try {
  process.loadEnvFile()
} catch (error) {
  if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error
}

function requireEnv(name: string): string {
  const value = process.env[name]?.trim()
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`)
  }
  return value
}

function optionalEnv(name: string): string | undefined {
  return process.env[name]?.trim() || undefined
}

function parsePort(value: string): number {
  const port = Number(value)
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(
      `PORT must be an integer between 1 and 65535, got "${value}"`,
    )
  }
  return port
}

function parseNodeEnv(value: string): NodeEnvironment {
  if (!NODE_ENVIRONMENTS.includes(value as NodeEnvironment)) {
    throw new Error(
      `NODE_ENV must be one of ${NODE_ENVIRONMENTS.join(', ')}, got "${value}"`,
    )
  }
  return value as NodeEnvironment
}

function parseDatabaseUrl(value: string): string {
  if (!value.startsWith('mysql://')) {
    // Never echo the value: it contains the database password.
    throw new Error('DATABASE_URL must be a mysql:// connection string')
  }
  return value
}

const nodeEnv = parseNodeEnv(requireEnv('NODE_ENV'))

export const env: EnvConfig = {
  port: parsePort(requireEnv('PORT')),
  nodeEnv,
  clientUrl: requireEnv('CLIENT_URL'),
  databaseUrl: parseDatabaseUrl(requireEnv('DATABASE_URL')),
  databaseSslCa: optionalEnv('DATABASE_SSL_CA'),
  isProduction: nodeEnv === 'production',
}
