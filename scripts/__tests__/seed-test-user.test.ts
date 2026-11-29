import { describe, it, expect, vi } from 'vitest'

// Mock the shared Prisma client before importing the module under test
vi.mock('../_prisma', () => ({
  prisma: {
    user: { upsert: vi.fn() },
    $disconnect: vi.fn(),
  },
}))

// Mock bcryptjs — we don't want real hashing in unit tests
vi.mock('bcryptjs', () => ({
  default: {
    hash: vi.fn().mockResolvedValue('hashed-test-password'),
  },
  hash: vi.fn().mockResolvedValue('hashed-test-password'),
}))

import {
  TEST_EMAIL,
  TEST_NAME,
  TEST_PASSWORD,
  buildTestUserPayload,
  buildTestUpsertArgs,
  E2E_ADMIN_EMAIL,
  buildE2EAdminPayload,
  buildE2EAdminUpsertArgs,
  stagingRefusalReason,
} from '../seed-test-user'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

describe('seed-test-user constants', () => {
  it('exports the correct test email', () => {
    expect(TEST_EMAIL).toBe('test@test.com')
  })

  it('exports the correct test user name', () => {
    expect(TEST_NAME).toBe('Test User')
  })

  it('exports the correct test password', () => {
    expect(TEST_PASSWORD).toBe('Test1234!')
  })
})

describe('buildTestUserPayload', () => {
  it('returns an object with the test email and name', async () => {
    const payload = await buildTestUserPayload('anypassword')
    expect(payload.email).toBe(TEST_EMAIL)
    expect(payload.name).toBe(TEST_NAME)
  })

  it('includes a hashed password (not the plaintext)', async () => {
    const payload = await buildTestUserPayload('anypassword')
    expect(payload.password).toBe('hashed-test-password')
    expect(payload.password).not.toBe('anypassword')
  })

  it('includes a valid emailVerified Date', async () => {
    const before = new Date()
    const payload = await buildTestUserPayload('anypassword')
    const after = new Date()
    expect(payload.emailVerified).toBeInstanceOf(Date)
    expect(payload.emailVerified.getTime()).toBeGreaterThanOrEqual(before.getTime())
    expect(payload.emailVerified.getTime()).toBeLessThanOrEqual(after.getTime())
  })

  it('does NOT set isAdmin (test users are not admins)', async () => {
    const payload = await buildTestUserPayload('anypassword')
    expect((payload as Record<string, unknown>).isAdmin).toBeUndefined()
  })

  it('shape has all required fields', async () => {
    const payload = await buildTestUserPayload('anypassword')
    expect(payload).toMatchObject({
      email: expect.any(String),
      name: expect.any(String),
      password: expect.any(String),
      emailVerified: expect.any(Date),
    })
  })
})

describe('buildTestUpsertArgs', () => {
  const mockPayload = {
    email: TEST_EMAIL,
    name: TEST_NAME,
    password: 'hashed-test-password',
    emailVerified: new Date(),
  }

  it('sets where clause to test email', () => {
    const args = buildTestUpsertArgs(mockPayload)
    expect(args.where).toEqual({ email: TEST_EMAIL })
  })

  it('sets update to an empty object (idempotent — never overwrites existing data)', () => {
    const args = buildTestUpsertArgs(mockPayload)
    expect(args.update).toEqual({})
  })

  it('passes the full payload as the create data', () => {
    const args = buildTestUpsertArgs(mockPayload)
    expect(args.create).toEqual(mockPayload)
  })

  it('update is empty — no fields would be overwritten on re-run', () => {
    const args = buildTestUpsertArgs(mockPayload)
    expect(Object.keys(args.update)).toHaveLength(0)
  })
})

describe('E2E admin fixture', () => {
  it('payload is an admin with a hashed password', async () => {
    const payload = await buildE2EAdminPayload('anypassword')
    expect(payload.email).toBe(E2E_ADMIN_EMAIL)
    expect(payload.isAdmin).toBe(true)
    expect(payload.password).toBe('hashed-test-password')
  })

  it('upsert re-asserts isAdmin but never touches the password', async () => {
    const args = buildE2EAdminUpsertArgs(await buildE2EAdminPayload('x'))
    expect(args.where).toEqual({ email: E2E_ADMIN_EMAIL })
    expect(args.update).toEqual({ isAdmin: true })
  })
})

describe('stagingRefusalReason', () => {
  const STAGING = 'postgresql://u:p@staging.example.com:5432/db'
  const PROD = 'postgresql://u:p@prod.example.com:6543/db'

  function siteDir(env: string, envLocal?: string) {
    const dir = mkdtempSync(join(tmpdir(), 'seed-guard-'))
    writeFileSync(join(dir, '.env'), env)
    if (envLocal) writeFileSync(join(dir, '.env.local'), envLocal)
    return dir
  }
  const marker = '# DB-DOCTOR: staging | host=staging.example.com:5432 | synced=2026-11-28\n'

  it('allows the synced staging host', () => {
    expect(stagingRefusalReason(STAGING, siteDir(marker))).toBeNull()
  })

  it('refuses without a DB-DOCTOR marker', () => {
    expect(stagingRefusalReason(STAGING, siteDir('DATABASE_URL=x\n'))).toMatch(/marker/)
  })

  it('refuses a host other than the synced staging host', () => {
    expect(stagingRefusalReason(PROD, siteDir(marker))).toMatch(/not the synced staging host/)
  })

  it('refuses when the target is the production host', () => {
    const dir = siteDir('# DB-DOCTOR: staging | host=prod.example.com:6543 | synced=2026-11-28\n', `PRODUCTION_DATABASE_URL="${PROD}"\n`)
    expect(stagingRefusalReason(PROD, dir)).toMatch(/production/)
  })

  it('refuses when DATABASE_URL is unset', () => {
    expect(stagingRefusalReason(undefined, siteDir(marker))).toMatch(/not set/)
  })
})
