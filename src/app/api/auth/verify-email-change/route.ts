import { NextRequest, NextResponse } from 'next/server'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import { auth } from '@/lib/auth'
import { reissueCurrentSession } from '@/lib/session-revocation'
import { logAuditEvent } from '@/lib/audit'
import { authLimiter, clientIp } from '@/lib/rate-limit'

export async function GET(req: NextRequest) {
  const ip = clientIp(req)

  // Symmetric rate-limit with signup / forgot / reset / password-change. Token entropy makes
  // brute-force infeasible in practice; this is defense-in-depth against accidental token-leak
  // replay storms (e.g., an email forwarder bouncing the same token thousands of times).
  const { success } = await authLimiter.check(`email-verify-change:${ip}`)
  if (!success) {
    redirect('/settings?error=rate_limited')
  }

  const token = req.nextUrl.searchParams.get('token')
  if (!token) {
    redirect('/settings?error=invalid_token')
  }

  // Wrap DB ops so a transient Prisma failure surfaces as a friendly error redirect
  // rather than a bare 500 that loses the user mid-flow.
  let userId: string
  let pendingEmail: string
  let revokedAt: Date
  let keepCurrent = false
  try {
    const user = await prisma.user.findUnique({
      where: { emailChangeToken: token },
      select: {
        id: true,
        email: true,
        pendingEmail: true,
        emailChangeExpiry: true,
      },
    })

    if (!user) {
      redirect('/settings?error=invalid_token')
    }

    if (!user.emailChangeExpiry || user.emailChangeExpiry < new Date()) {
      redirect('/settings?error=token_expired')
    }

    if (!user.pendingEmail) {
      redirect('/settings?error=invalid_token')
    }

    const existing = await prisma.user.findUnique({
      where: { email: user.pendingEmail },
      select: { id: true },
    })
    if (existing) {
      redirect('/settings?error=email_taken')
    }

    // The link is often opened in a different browser or mail app, so only keep this
    // browser signed in when it already holds a live session for the same account.
    const session = await auth()
    keepCurrent = session?.user?.id === user.id

    // Revoke every other session (FOU-909): one an attacker already holds must not
    // survive the owner moving the account to a new address. Matches password change.
    revokedAt = new Date()
    await prisma.user.update({
      where: { id: user.id },
      data: {
        email: user.pendingEmail,
        pendingEmail: null,
        emailChangeToken: null,
        emailChangeExpiry: null,
        sessionsRevokedAt: revokedAt,
      },
    })

    userId = user.id
    pendingEmail = user.pendingEmail
  } catch (err) {
    // Next.js redirect() throws a special error to trigger navigation — must rethrow
    if (err && typeof err === 'object' && 'digest' in err && typeof (err as { digest: string }).digest === 'string' && (err as { digest: string }).digest.startsWith('NEXT_REDIRECT')) {
      throw err
    }
    redirect('/settings?error=verification_failed')
  }

  void logAuditEvent(userId, 'email_change_confirmed', ip, { email: pendingEmail })

  const res = NextResponse.redirect(new URL('/settings?email_changed=1', req.nextUrl.origin))
  if (keepCurrent) {
    // Failure here just leaves this browser signed out too — the safe direction.
    await reissueCurrentSession(req, res, userId, revokedAt, { email: pendingEmail }).catch(() => false)
  }
  return res
}
