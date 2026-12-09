import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { sendPasswordResetEmail } from '@/lib/email'
import { authLimiter, clientIp } from '@/lib/rate-limit'
import crypto from 'crypto'
import { rejectBots } from '@/lib/botid'

export async function POST(request: NextRequest) {
  const botResponse = await rejectBots()
  if (botResponse) return botResponse

  const ip = clientIp(request)
  const { success } = await authLimiter.check(ip)
  if (!success) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }

  const body = await request.json().catch(() => null)
  const email = body?.email
  if (!email || typeof email !== 'string') {
    return NextResponse.json({ message: 'If an account exists, a reset link has been sent.' })
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email) || email.length > 320) {
    return NextResponse.json({ message: 'If an account exists, a reset link has been sent.' })
  }

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) {
    return NextResponse.json({ message: 'If an account exists, a reset link has been sent.' })
  }

  const token = crypto.randomBytes(32).toString('hex')
  const expires = new Date(Date.now() + 3600000) // 1 hour

  await prisma.$transaction([
    prisma.passwordResetToken.deleteMany({ where: { email } }),
    prisma.passwordResetToken.create({ data: { email, token, expires } }),
  ])

  try {
    await sendPasswordResetEmail(email, token)
  } catch (err) { console.error('Transactional email send failed', err) }

  return NextResponse.json({ message: 'If an account exists, a reset link has been sent.' })
}
