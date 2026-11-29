/**
 * @description Seeds the staging E2E users for QA and E2E testing: test@test.com (regular user) and e2e-admin@test.com (isAdmin=true, used by the Playwright admin storageState). Both use the shared staging test password. Safe to run multiple times (upsert). Refuses to run unless the target DB is the db-doctor-verified staging host — a known-password admin must never exist in production.
 * @tables users
 */
import { prisma } from './_prisma'
import bcrypt from 'bcryptjs'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'


export const TEST_EMAIL = 'test@test.com'
export const TEST_NAME = 'Test User'
export const TEST_PASSWORD = 'Test1234!'

export const E2E_ADMIN_EMAIL = 'e2e-admin@test.com'
export const E2E_ADMIN_NAME = 'E2E Admin'

export async function buildTestUserPayload(password: string) {
  const hash = await bcrypt.hash(password, 12)
  return {
    email: TEST_EMAIL,
    name: TEST_NAME,
    password: hash,
    emailVerified: new Date(),
  }
}

export function buildTestUpsertArgs(createPayload: Awaited<ReturnType<typeof buildTestUserPayload>>) {
  return {
    where: { email: TEST_EMAIL },
    update: {},
    create: createPayload,
  }
}

export async function buildE2EAdminPayload(password: string) {
  const hash = await bcrypt.hash(password, 12)
  return {
    email: E2E_ADMIN_EMAIL,
    name: E2E_ADMIN_NAME,
    password: hash,
    isAdmin: true as const,
    emailVerified: new Date(),
  }
}

export function buildE2EAdminUpsertArgs(createPayload: Awaited<ReturnType<typeof buildE2EAdminPayload>>) {
  return {
    where: { email: E2E_ADMIN_EMAIL },
    // Re-asserts admin on re-run so the fixture self-heals if someone demotes it;
    // the password is left alone, matching the test user.
    update: { isAdmin: true },
    create: createPayload,
  }
}

const MARKER_RE = /^#\s*DB-DOCTOR:\s*staging\s*\|\s*host=([^\s|]+)/m

function hostOf(url: string): string | null {
  try {
    const u = new URL(url)
    return `${u.hostname}:${u.port || '5432'}`
  } catch {
    return null
  }
}

function readEnvVar(contents: string, key: string): string | undefined {
  const m = contents.match(new RegExp(`^${key}\\s*=\\s*"?([^"\\n]+)"?`, 'm'))
  return m?.[1]
}

/**
 * Mirrors /home/cedar/Projects/db-doctor.ts: the DB this run will write to must
 * be the host recorded in .env's DB-DOCTOR staging marker (written by /db-sync).
 * Lives here rather than only in build-seed.ts because the script can be run by
 * hand with any DATABASE_URL, and this one creates a known-password admin.
 * Returns a refusal reason, or null when the target is verified staging.
 */
export function stagingRefusalReason(databaseUrl: string | undefined, dir: string = process.cwd()): string | null {
  if (process.env.VERCEL_ENV === 'production') return 'VERCEL_ENV is production'
  if (!databaseUrl) return 'DATABASE_URL is not set'
  const target = hostOf(databaseUrl)
  if (!target) return 'DATABASE_URL is not a valid URL'

  const envPath = resolve(dir, '.env')
  if (!existsSync(envPath)) return `.env not found at ${envPath}`
  const env = readFileSync(envPath, 'utf8')
  if (env.includes('# Created by Vercel CLI')) return '.env was clobbered by `vercel env pull`'
  const marker = env.match(MARKER_RE)
  if (!marker) return '.env has no DB-DOCTOR staging marker — run /db-sync'
  if (marker[1] !== target) return `DATABASE_URL host ${target} is not the synced staging host ${marker[1]}`

  const localPath = resolve(dir, '.env.local')
  if (existsSync(localPath)) {
    const prodUrl = readEnvVar(readFileSync(localPath, 'utf8'), 'PRODUCTION_DATABASE_URL')
    if (prodUrl && hostOf(prodUrl) === target) return 'DATABASE_URL points at the production host'
  }
  return null
}

async function main() {
  const refusal = stagingRefusalReason(process.env.DATABASE_URL)
  if (refusal) {
    console.error(`Refusing to seed: ${refusal}. Run via /build-seed against staging only.`)
    process.exitCode = 1
    return
  }

  const createPayload = await buildTestUserPayload(TEST_PASSWORD)
  const user = await prisma.user.upsert(buildTestUpsertArgs(createPayload))
  console.log('Test user seeded:', user.email)

  const adminPayload = await buildE2EAdminPayload(TEST_PASSWORD)
  const admin = await prisma.user.upsert(buildE2EAdminUpsertArgs(adminPayload))
  console.log('E2E admin seeded:', admin.email)
}

// The unit test imports this module for its builders; don't seed (or refuse) under vitest.
if (!process.env.VITEST) {
  main().catch((err) => {
    console.error(err)
    process.exitCode = 1
  }).finally(() => prisma.$disconnect())
}
