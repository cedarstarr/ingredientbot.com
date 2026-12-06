import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { sendAccountDeletedEmail } from '@/lib/email'
import { logAuditEvent } from '@/lib/audit'
import { authLimiter, rateLimitResponse, clientIp } from '@/lib/rate-limit'
import bcrypt from 'bcryptjs'
import { invalidatePublicRecipe } from '@/lib/public-content-cache'

export async function DELETE(request: NextRequest) {
  // Rate-limit before bcrypt-compare. A stolen session cookie otherwise allows
  // unbounded password guesses against the account-delete confirm field, which
  // would let an attacker phish out the password before deleting the account.
  const ip = clientIp(request)
  const { success } = await authLimiter.check(`account-delete:${ip}`)
  if (!success) return rateLimitResponse()

  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json().catch(() => null)
  const { password } = body ?? {}
  if (!password || typeof password !== 'string') {
    return NextResponse.json({ error: 'Password is required' }, { status: 400 })
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, password: true, email: true, name: true },
  })
  if (!user?.password) {
    return NextResponse.json({ error: 'No password set' }, { status: 400 })
  }

  const valid = await bcrypt.compare(password, user.password)
  if (!valid) {
    return NextResponse.json({ error: 'Invalid password' }, { status: 400 })
  }

  void logAuditEvent(session.user.id, 'account_delete', null)

  const shared = await prisma.recipe.findMany({
    where: { userId: session.user.id, publicSlug: { not: null } },
    select: { publicSlug: true },
  })

  await prisma.user.delete({ where: { id: session.user.id } })

  // A deleted account's shared recipes must stop serving now, not when the
  // hour-long public cache lapses (same reason as recipe DELETE, FOU-852).
  for (const r of shared) invalidatePublicRecipe(r.publicSlug)

  try {
    await sendAccountDeletedEmail(user.email, user.name ?? undefined)
  } catch (err) { console.error('Transactional email send failed', err) }

  return NextResponse.json({ message: 'Account deleted' })
}
