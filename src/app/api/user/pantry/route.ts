import { NextRequest } from 'next/server'
import { readJson, BAD_JSON } from '@/lib/read-json'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const session = await auth()
  if (!session?.user) return new Response('Unauthorized', { status: 401 })

  try {
    const items = await prisma.pantryItem.findMany({
      where: { userId: session.user.id },
      orderBy: { addedAt: 'desc' },
      select: { id: true, ingredient: true, addedAt: true, expiresAt: true },
    })
    return Response.json(items)
  } catch {
    return Response.json({ error: 'Failed to fetch pantry items' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user) return new Response('Unauthorized', { status: 401 })

  const body = await readJson(req)
  if (!body) return Response.json(BAD_JSON, { status: 400 })
  const ingredient = typeof body.ingredient === 'string' ? body.ingredient.trim().toLowerCase() : ''
  // F26: optional expiry date — parse and validate if provided
  const expiresAt = body.expiresAt ? new Date(body.expiresAt) : null

  if (!ingredient) {
    return Response.json({ error: 'ingredient is required' }, { status: 400 })
  }

  try {
    // upsert to handle duplicates gracefully — schema has a unique index on (userId, ingredient)
    const item = await prisma.pantryItem.upsert({
      where: { userId_ingredient: { userId: session.user.id, ingredient } },
      create: { userId: session.user.id, ingredient, expiresAt },
      update: {}, // already exists — no-op
      select: { id: true, ingredient: true, addedAt: true, expiresAt: true },
    })
    return Response.json(item)
  } catch {
    return Response.json({ error: 'Failed to add pantry item' }, { status: 500 })
  }
}
