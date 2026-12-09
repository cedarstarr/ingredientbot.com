import { NextRequest } from 'next/server'
import { readJson, BAD_JSON } from '@/lib/read-json'
import { auth } from '@/lib/auth'
import { generateText } from 'ai'
import { trackedModel } from '@/lib/ai'
import { aiLimiter, clientIp } from '@/lib/rate-limit'
import { canonicalize, getCached, setCached, sha256 } from '@/lib/recipe-cache'

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session) return new Response('Unauthorized', { status: 401 })

  const ip = clientIp(req)
  const { success } = await aiLimiter.check(ip)
  if (!success) return new Response('Too many requests', { status: 429 })

  if (process.env.PLAYWRIGHT_TEST === 'true') {
    return Response.json({ comment: 'This ingredient adds a sharp, salty depth that is essential to the dish. A close substitute will work but the flavor will be milder.' })
  }

  // FOU-321: this route never used Anthropic — trackedModel resolves to the broker (see
  // src/lib/ai.ts). The stale ANTHROPIC_API_KEY guard from the old allergen escalation
  // would have 503'd a working route the moment that unused key was cleaned up.
  const laneConfigured = Boolean(process.env.AI_BROKER_URL || process.env.GROQ_API_KEY)
  if (!laneConfigured) {
    return Response.json({ error: 'AI service not configured' }, { status: 503 })
  }

  const parsed = await readJson(req)
  if (!parsed) return Response.json(BAD_JSON, { status: 400 })
  const { recipeTitle, ingredient, action } = parsed

  // Comments are deterministic for the same (action, ingredient, recipeTitle) tuple.
  const inputHash = sha256(canonicalize({ action, ingredient, recipeTitle }))
  const cached = await getCached<{ comment: string }>('comment', inputHash)
  if (cached) return Response.json(cached)

  let text: string
  try {
    const response = await generateText({
      model: trackedModel('google', 'gemini-2.5-flash-lite', { feature: 'ingredient-comment', userId: session.user.id }),
      maxOutputTokens: 100,
      messages: [{
        role: 'user',
        content: `In the context of "${recipeTitle}", what is the effect of ${action === 'add' ? 'adding' : 'removing'} ${ingredient}? Reply in exactly 1-2 sentences focusing on flavor, texture, or nutrition. Be specific and helpful.`,
      }],
    })
    text = response.text
  } catch {
    return Response.json({ error: 'AI service unavailable' }, { status: 503 })
  }

  const result = { comment: text }
  await setCached('comment', inputHash, result)
  return Response.json(result)
}
