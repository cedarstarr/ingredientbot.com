import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { readJson, BAD_JSON } from '@/lib/read-json'
import type { Prisma } from '@/generated/prisma/client'
import { generateText } from 'ai'
import { dietaryModel, hasAllergenRestriction } from '@/lib/ai'
import { aiLimiter, clientIp } from '@/lib/rate-limit'

export const maxDuration = 30

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const ip = clientIp(req)
  const { success } = await aiLimiter.check(ip)
  if (!success) return new Response('Too many requests', { status: 429 })

  const { id } = await params
  const recipe = await prisma.recipe.findFirst({
    where: { id, userId: session.user.id },
  })
  if (!recipe) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const body = await readJson(req)
  if (!body) return NextResponse.json(BAD_JSON, { status: 400 })
  const { diet } = body
  const validDiets = ['gluten-free', 'vegan', 'keto', 'dairy-free', 'nut-free']
  if (!diet || !validDiets.includes(diet)) {
    return NextResponse.json(
      { error: `diet must be one of: ${validDiets.join(', ')}` },
      { status: 400 }
    )
  }

  if (process.env.PLAYWRIGHT_TEST === 'true') {
    return NextResponse.json({
      convertedIngredients: ['400g gluten-free pasta', '4 eggs', '100g Pecorino Romano', '150g guanciale'],
      adjustedInstructions: ['Boil gluten-free pasta per package instructions', 'Fry guanciale until crispy', 'Mix eggs and cheese off heat', 'Combine and serve immediately'],
      changes: [{ original: 'Spaghetti', replacement: 'Gluten-free pasta', reason: 'To make the dish gluten-free' }],
      flavorNotes: 'Gluten-free pasta has a slightly different texture but the dish retains its rich, savory character.',
      difficulty: 'same',
    })
  }

  const laneConfigured = Boolean(process.env.AI_BROKER_URL || process.env.GROQ_API_KEY)
  if (!laneConfigured) {
    return new Response('AI service not configured', { status: 503 })
  }

  // FOU-631: this route only ever checked the requested target diet, so a user with a
  // nut allergy on file who asked to convert to "vegan" got allergenFlag: false and no
  // hard-constraint prompt — their stored allergy sat unused. Load it and OR it in,
  // matching the substitute route (src/app/api/recipes/[id]/substitute/route.ts).
  const dietaryProfile = await prisma.dietaryProfile.findUnique({
    where: { userId: session.user.id },
    select: { restrictions: true },
  })
  const storedRestrictions = dietaryProfile?.restrictions ?? []

  // FOU-321: "make this dairy-free" is an allergen claim when the target diet is
  // allergen-bearing. This no longer escalates to a paid model — it flags the response
  // (no frontend consumer today; grepped 2026-09-08) instead of certifying the result.
  const isAllergenCall = hasAllergenRestriction([diet]) || hasAllergenRestriction(storedRestrictions)

  const recipeData = recipe.recipeData as {
    title?: string
    ingredients?: string[]
    instructions?: string[]
  }

  // Same restriction-injection pattern as substitute/modify: a stored allergy has to
  // survive into the prompt even when it's unrelated to the requested target diet.
  const restrictionLines: string[] = []
  if (storedRestrictions.length) {
    restrictionLines.push(
      hasAllergenRestriction(storedRestrictions)
        ? `HARD CONSTRAINT — the user has allergen-bearing restrictions: ${storedRestrictions.join(', ')}. Every ingredient in the converted recipe must be safe under all of them, in addition to fitting "${diet}". If a common ${diet} substitute would violate one (e.g. almond flour for a nut allergy), do not use it — choose a different substitute. If no safe conversion exists, say so in "flavorNotes" and leave the ingredients unconverted.`
        : `User dietary restrictions (always apply): ${storedRestrictions.join(', ')}.`
    )
  }
  const restrictionContext = restrictionLines.length ? `\n\n${restrictionLines.join('\n')}` : ''

  let text: string
  try {
    const response = await generateText({
      model: dietaryModel([diet, ...storedRestrictions], { feature: 'diet-conversion', userId: session.user.id }),
      maxOutputTokens: 800,
      system: `You are a professional chef specializing in dietary adaptations. Convert recipes to fit specific dietary restrictions while maintaining flavor and texture. Respond with JSON:
{
  "convertedIngredients": ["ingredient 1 with quantity", "ingredient 2 with quantity"],
  "adjustedInstructions": ["step 1", "step 2"],
  "changes": [
    { "original": "original ingredient", "replacement": "new ingredient", "reason": "why" }
  ],
  "flavorNotes": "brief note on how the dish will taste differently",
  "difficulty": "easier|same|harder"
}${restrictionContext}`,
      messages: [{
        role: 'user',
        content: `Convert this recipe to ${diet}:

Title: ${recipeData.title || recipe.title}
Ingredients: ${JSON.stringify(recipeData.ingredients || recipe.sourceIngredients)}
Instructions: ${JSON.stringify(recipeData.instructions || [])}`,
      }],
    })
    text = response.text
  } catch {
    return NextResponse.json({ error: 'AI service unavailable' }, { status: 503 })
  }

  const jsonMatch = text.match(/\{[\s\S]*\}/)
  if (!jsonMatch) {
    return NextResponse.json({ error: 'Failed to parse conversion' }, { status: 500 })
  }

  let conversion: unknown
  try {
    conversion = JSON.parse(jsonMatch[0])
  } catch {
    return NextResponse.json({ error: 'Failed to parse conversion' }, { status: 500 })
  }

  // Save as modification on the recipe
  const existingMods = Array.isArray(recipe.modifications) ? recipe.modifications : []
  const newMods = [
    ...existingMods,
    {
      type: 'diet-conversion',
      diet,
      conversion,
      timestamp: new Date().toISOString(),
    },
  ]

  await prisma.recipe.update({
    where: { id },
    data: { modifications: newMods as unknown as Prisma.InputJsonValue },
  })

  return NextResponse.json({
    ...(conversion as object),
    // FOU-321: flag, not clearance — see the note above the isAllergenCall assignment.
    allergenFlag: isAllergenCall,
  })
}
