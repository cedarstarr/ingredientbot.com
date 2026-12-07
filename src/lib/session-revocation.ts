import { encode, decode } from 'next-auth/jwt'
import type { JWT } from 'next-auth/jwt'
import type { NextRequest, NextResponse } from 'next/server'

/**
 * Session revocation compares `sessionsRevokedAt` against `authTime` — the moment the
 * token was signed in (or deliberately re-issued), in ms — NOT against `iat`.
 *
 * chose authTime over iat because the middleware's NextAuth wrapper re-encodes the
 * session cookie on every request, and encode() stamps a fresh `iat` each time. With
 * an iat comparison, any revoked session that made one more request came back with an
 * iat newer than the revocation and was valid again. `authTime` is a claim we set, so
 * re-encoding carries it forward unchanged.
 *
 * A token without `authTime` predates this claim; it is treated as signed in at time 0,
 * so it is revoked whenever the user has ever revoked sessions. That costs such users
 * one sign-in, which is the price of not letting an old, laundered token survive.
 */
export function isSessionRevoked(
  sessionsRevokedAt: Date | null | undefined,
  token: Pick<JWT, 'authTime'>,
): boolean {
  if (!sessionsRevokedAt) return false
  const authTime = typeof token.authTime === 'number' ? token.authTime : 0
  return sessionsRevokedAt.getTime() > authTime
}

const SESSION_COOKIE_NAMES = ['__Secure-authjs.session-token', 'authjs.session-token'] as const
// Auth.js default session maxAge (auth.ts sets none).
const SESSION_MAX_AGE_SECONDS = 30 * 24 * 60 * 60

function sessionSecret(): string | undefined {
  return process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET
}

/**
 * Re-issues the caller's own session cookie after a revocation so that this browser
 * stays signed in while every other session is cut off. The new token keeps the
 * existing claims, takes `overrides`, and gets `authTime = revokedAt` so it passes
 * `isSessionRevoked` (strict `>`), while every older token fails it.
 *
 * Returns false — leaving the caller signed out like everyone else — when the request
 * carries no plain session cookie for `userId` (different browser, chunked cookie,
 * undecodable token). That is the safe failure: sign-out everywhere.
 */
export async function reissueCurrentSession(
  req: NextRequest,
  res: NextResponse,
  userId: string,
  revokedAt: Date,
  overrides: Partial<JWT> = {},
): Promise<boolean> {
  const secret = sessionSecret()
  if (!secret) return false

  const name = SESSION_COOKIE_NAMES.find((n) => req.cookies.has(n))
  if (!name) return false
  const raw = req.cookies.get(name)?.value
  if (!raw) return false

  let current: JWT | null
  try {
    current = await decode({ token: raw, secret, salt: name })
  } catch {
    return false
  }
  if (!current || current.id !== userId || (current as { invalid?: boolean }).invalid) return false

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { iat, exp, jti, ...claims } = current as JWT & { exp?: number; jti?: string }
  const token = await encode({
    token: { ...claims, ...overrides, authTime: revokedAt.getTime() },
    secret,
    salt: name,
    maxAge: SESSION_MAX_AGE_SECONDS,
  })

  res.cookies.set(name, token, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    secure: name.startsWith('__Secure-'),
    maxAge: SESSION_MAX_AGE_SECONDS,
  })
  return true
}
