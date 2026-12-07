import { describe, it, expect, beforeAll } from 'vitest'
import { NextRequest, NextResponse } from 'next/server'
import { encode, decode } from 'next-auth/jwt'
import { isSessionRevoked, reissueCurrentSession } from '@/lib/session-revocation'

const SECRET = 'test-secret-for-session-revocation-0123456789'
const NAME = 'authjs.session-token'

beforeAll(() => {
  process.env.AUTH_SECRET = SECRET
})

describe('isSessionRevoked', () => {
  it('never revokes when the user has not revoked sessions', () => {
    expect(isSessionRevoked(null, { authTime: 1 })).toBe(false)
    expect(isSessionRevoked(undefined, {})).toBe(false)
  })

  it('revokes a session signed in before the revocation', () => {
    expect(isSessionRevoked(new Date(2_000), { authTime: 1_000 })).toBe(true)
  })

  it('keeps a session signed in (or re-issued) at or after the revocation', () => {
    expect(isSessionRevoked(new Date(2_000), { authTime: 2_000 })).toBe(false)
    expect(isSessionRevoked(new Date(2_000), { authTime: 3_000 })).toBe(false)
  })

  it('revokes a legacy token with no authTime, however fresh its iat', () => {
    // iat is refreshed on every middleware re-encode, so it must not rescue a token.
    expect(isSessionRevoked(new Date(2_000), { iat: 9_999_999_999 } as never)).toBe(true)
  })
})

async function requestWith(token: string | null, name = NAME) {
  const headers = new Headers()
  if (token) headers.set('cookie', `${name}=${token}`)
  return new NextRequest('https://example.test/api/auth/verify-email-change?token=x', { headers })
}

describe('reissueCurrentSession', () => {
  it('re-issues the caller\'s own session with authTime = revokedAt and the overrides', async () => {
    const old = await encode({ token: { id: 'u1', email: 'old@x.test', authTime: 1_000 }, secret: SECRET, salt: NAME })
    const revokedAt = new Date(5_000)
    const res = NextResponse.redirect('https://example.test/settings')

    const ok = await reissueCurrentSession(await requestWith(old), res, 'u1', revokedAt, { email: 'new@x.test' })

    expect(ok).toBe(true)
    const cookie = res.cookies.get(NAME)
    expect(cookie?.httpOnly).toBe(true)
    const decoded = await decode({ token: cookie!.value, secret: SECRET, salt: NAME })
    expect(decoded?.id).toBe('u1')
    expect(decoded?.email).toBe('new@x.test')
    expect(decoded?.authTime).toBe(5_000)
    expect(isSessionRevoked(revokedAt, decoded!)).toBe(false)
    // The old token is still cut off.
    expect(isSessionRevoked(revokedAt, { authTime: 1_000 })).toBe(true)
  })

  it('marks the cookie secure when the session uses the __Secure- name', async () => {
    const secureName = '__Secure-authjs.session-token'
    const old = await encode({ token: { id: 'u1' }, secret: SECRET, salt: secureName })
    const res = NextResponse.redirect('https://example.test/settings')
    expect(await reissueCurrentSession(await requestWith(old, secureName), res, 'u1', new Date())).toBe(true)
    expect(res.cookies.get(secureName)?.secure).toBe(true)
  })

  it('refuses when the browser holds no session', async () => {
    const res = NextResponse.redirect('https://example.test/settings')
    expect(await reissueCurrentSession(await requestWith(null), res, 'u1', new Date())).toBe(false)
    expect(res.cookies.get(NAME)).toBeUndefined()
  })

  it('refuses a session belonging to another user', async () => {
    const other = await encode({ token: { id: 'u2' }, secret: SECRET, salt: NAME })
    const res = NextResponse.redirect('https://example.test/settings')
    expect(await reissueCurrentSession(await requestWith(other), res, 'u1', new Date())).toBe(false)
    expect(res.cookies.get(NAME)).toBeUndefined()
  })

  it('refuses a token flagged invalid or one it cannot decode', async () => {
    const invalid = await encode({ token: { id: 'u1', invalid: true }, secret: SECRET, salt: NAME })
    const res = NextResponse.redirect('https://example.test/settings')
    expect(await reissueCurrentSession(await requestWith(invalid), res, 'u1', new Date())).toBe(false)
    expect(await reissueCurrentSession(await requestWith('garbage'), res, 'u1', new Date())).toBe(false)
    expect(res.cookies.get(NAME)).toBeUndefined()
  })
})
