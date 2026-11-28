import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

const patchSchema = z
  .object({
    status: z.enum(['new', 'triaged', 'fixed', 'dismissed']).optional(),
    adminNote: z.string().max(5000).nullable().optional(),
  })
  .refine((v) => v.status !== undefined || v.adminNote !== undefined, { message: 'Nothing to update' })

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  // Middleware only admin-gates /admin pages, not /api/admin — the check lives here.
  const session = await auth()
  if (!session?.user || session.user.isAdmin !== true) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const { id } = await params

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
  const parsed = patchSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? 'Invalid update' }, { status: 400 })
  }

  const existing = await prisma.errorReport.findUnique({ where: { id }, select: { id: true } })
  if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const { status, adminNote } = parsed.data
  const report = await prisma.errorReport.update({
    where: { id },
    data: {
      ...(status !== undefined ? { status } : {}),
      ...(adminNote !== undefined ? { adminNote: adminNote?.trim() || null } : {}),
    },
    select: { id: true, status: true, adminNote: true },
  })
  return NextResponse.json({ report })
}
