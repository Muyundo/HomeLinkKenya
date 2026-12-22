import { defineConfig } from 'prisma/config'

// The Prisma CLI does not read .env by itself. Load server/.env when present;
// in hosted environments the variables are injected directly.
try {
  process.loadEnvFile()
} catch (error) {
  if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: process.env['DATABASE_URL'],
    // Throwaway database `prisma migrate dev` uses to detect schema drift.
    shadowDatabaseUrl: process.env['SHADOW_DATABASE_URL'],
  },
})
