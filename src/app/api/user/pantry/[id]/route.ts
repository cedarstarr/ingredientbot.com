import { NextRequest } from 'next/server'
import { readJson, BAD_JSON } from '@/lib/read-json'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session?.user) return new Response('Unauthorized', { status: 401 })

  const { id } = await params
  const body = await readJson(req)
  if (!body) return Response.json(BAD_JSON, { status: 400 })

  try {
    const item = await prisma.pantryItem.findUnique({
      where: { id },
      select: { userId: true },
    })

    if (!item) return Response.json({ error: 'Not found' }, { status: 404 })
    if (item.userId !== session.user.id) return new Response('Forbidden', { status: 403 })

    // F26: update expiry date — pass null to clear it
    const expiresAt = body.expiresAt === null ? null : body.expiresAt ? new Date(body.expiresAt) : undefined

    const updated = await prisma.pantryItem.update({
      where: { id },
      data: { expiresAt },
      select: { id: true, ingredient: true, addedAt: true, expiresAt: true },
    })
    return Response.json(updated)
  } catch {
    return Response.json({ error: 'Failed to update pantry item' }, { status: 500 })
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session?.user) return new Response('Unauthorized', { status: 401 })

  const { id } = await params

  try {
    // Verify ownership before deleting — never allow cross-user deletes
    const item = await prisma.pantryItem.findUnique({
      where: { id },
      select: { userId: true },
    })

    if (!item) return Response.json({ error: 'Not found' }, { status: 404 })
    if (item.userId !== session.user.id) return new Response('Forbidden', { status: 403 })

    await prisma.pantryItem.delete({ where: { id } })
    return new Response(null, { status: 204 })
  } catch {
    return Response.json({ error: 'Failed to delete pantry item' }, { status: 500 })
  }
}
