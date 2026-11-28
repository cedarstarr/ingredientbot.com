import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { clientIp, rateLimitResponse, reportLimiter } from '@/lib/rate-limit'
import { sendErrorReportNotification } from '@/lib/email'
import { normalizeReportPageUrl } from '@/lib/report-page-url'
import { logger } from '@/lib/logger'

const reportSchema = z.object({
  kind: z.enum(['content', 'bug']),
  message: z.string().trim().min(10, 'Please give a little more detail (10 characters minimum).').max(5000),
  email: z.union([z.literal(''), z.string().trim().email().max(320)]).optional(),
  pageUrl: z.string().max(2000).optional(),
  // Honeypot — a real visitor never sees this field.
  website: z.string().optional(),
})

// Stored and emailed as-is for a person to read. No AI touches a report: a
// wrong-allergen report is acted on by a human checking the source, never
// summarised or triaged by a model (see CLAUDE.md, FOU-321).
export async function POST(req: NextRequest) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  const parsed = reportSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? 'Invalid report' }, { status: 400 })
  }
  const data = parsed.data

  // Bot filled the honeypot: pretend success so it learns nothing, store nothing.
  if (data.website) return NextResponse.json({ ok: true })

  const { success } = await reportLimiter.check(`report:${clientIp(req)}`)
  if (!success) return rateLimitResponse()

  let pageUrl: string | null = null
  if (data.pageUrl && data.pageUrl.trim()) {
    pageUrl = normalizeReportPageUrl(data.pageUrl, req.headers.get('host'))
    if (!pageUrl) {
      return NextResponse.json({ error: 'Page address must be a page on ingredientbot.com.' }, { status: 400 })
    }
  }

  // userId and the signed-in email come from the session only — never from the body.
  const session = await auth()
  const userId = session?.user?.id ?? null
  const email = session?.user?.email ?? (data.email ? data.email : null)
  const userAgent = req.headers.get('user-agent')?.slice(0, 500) ?? null

  await prisma.errorReport.create({
    data: { kind: data.kind, message: data.message, pageUrl, email, userId, userAgent },
  })

  // Awaited (a serverless function can freeze before an un-awaited send leaves)
  // but caught: a mail outage must not turn a saved report into an error.
  try {
    await sendErrorReportNotification({ kind: data.kind, pageUrl, message: data.message, email })
  } catch (err) {
    logger.error({ err: err instanceof Error ? err.message : String(err) }, '[report] notification email failed')
  }

  return NextResponse.json({ ok: true })
}
