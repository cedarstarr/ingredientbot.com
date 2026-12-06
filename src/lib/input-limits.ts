/**
 * Size/shape bounds for authenticated AI routes and the dietary profile (FOU-778).
 * Without them a caller can push up to the 4.5 MB body limit into a model prompt.
 *
 * chose reject-with-400 over silent truncation: a clipped list would quietly change what the
 * user asked for. `restrictions` / `dietary` (allergen-bearing) are deliberately NOT bounded
 * here — they are left for a separate, allergen-owner decision (see FOU-778 notes).
 */
import { z } from 'zod'

const shortText = (max: number) => z.string().max(max)
const stringList = (maxItems: number, maxLen: number) => z.array(z.string().max(maxLen)).max(maxItems)

export const generateInputSchema = z.object({
  ingredients: stringList(60, 100).optional(),
  expiringIngredients: stringList(60, 100).optional(),
  cuisine: shortText(60).optional(),
  leftovers: shortText(500).optional(),
  restaurantStyle: shortText(200).optional(),
  personalityPrompt: shortText(500).optional(),
  cookingMethod: shortText(60).optional(),
})

export const chatInputSchema = z.object({
  message: shortText(2000),
  // roles are enumerated so a forged `system` turn cannot enter the prompt
  history: z
    .array(z.object({ role: z.enum(['user', 'assistant']), content: shortText(4000) }))
    .max(50)
    .optional(),
})

export const substituteInputSchema = z.object({ missingIngredient: shortText(200) })

export const modifyInputSchema = z.object({
  action: shortText(60).optional(),
  targetMethod: shortText(60).optional(),
})

export const dietaryProfileInputSchema = z.object({
  cuisinePrefs: stringList(30, 60).optional(),
  dislikedIngredients: stringList(100, 100).optional(),
})

/** Validate only the bounded keys; unknown keys pass through untouched. */
export function exceedsLimits<T extends z.ZodType>(schema: T, data: unknown): boolean {
  return !schema.safeParse(data ?? {}).success
}

// ── Recipe import, save mode (FOU-869) ────────────────────────────────────────
// The client posts back the raw LLM extraction, so these rules coerce rather than reject
// the shapes a model routinely emits (numbers as strings, nulls, "Easy", numeric amounts).
// A value that cannot be read is dropped to its default; only a missing title, the wrong
// container type, or an oversized payload fails the save.

const blankToUndefined = (v: unknown) => (v === null || v === '' ? undefined : v)

/** null/'' → undefined; numbers become strings; anything else must already be a string. */
const looseText = (max: number) =>
  z.preprocess(
    (v) => (typeof v === 'number' && Number.isFinite(v) ? String(v) : blankToUndefined(v)),
    z.string().max(max).optional(),
  )

/** Numeric strings ("4", "4-6", "30 min") read by their leading number; unreadable → undefined. */
const looseNumber = (max: number) =>
  z.preprocess((v) => {
    const n = typeof v === 'string' ? Number.parseFloat(v) : v
    return typeof n === 'number' && Number.isFinite(n) && n >= 0 && n <= max ? n : undefined
  }, z.number().optional())

const looseInt = (max: number) =>
  z.preprocess((v) => {
    const n = typeof v === 'string' ? Number.parseFloat(v) : v
    return typeof n === 'number' && Number.isFinite(n) && n >= 0 && n <= max ? Math.round(n) : undefined
  }, z.number().int().optional())

export const importSaveSchema = z.object({
  title: z.preprocess(
    (v) => (typeof v === 'string' ? v.trim() : v),
    z.string().min(1, 'Recipe title is required').max(200),
  ),
  description: looseText(4000),
  servings: looseInt(1000),
  prepTimeMin: looseInt(10_000),
  cookTimeMin: looseInt(10_000),
  cuisine: looseText(60),
  difficulty: z.preprocess((v) => {
    const d = typeof v === 'string' ? v.trim().toLowerCase() : v
    return d === 'easy' || d === 'medium' || d === 'hard' ? d : undefined
  }, z.enum(['easy', 'medium', 'hard']).optional()),
  ingredients: z
    .array(
      z.object({
        name: z.preprocess((v) => (typeof v === 'number' ? String(v) : v), z.string().min(1).max(200)),
        amount: looseText(60).transform((v) => v ?? ''),
        unit: looseText(40).transform((v) => v ?? ''),
      }),
    )
    .max(100)
    .optional(),
  steps: z.array(z.preprocess((v) => (typeof v === 'number' ? String(v) : v), z.string().max(2000))).max(100).optional(),
  notes: looseText(4000),
  nutrition: z.preprocess(
    blankToUndefined,
    z
      .object({
        calories: looseNumber(100_000),
        protein: looseNumber(100_000),
        fat: looseNumber(100_000),
        carbs: looseNumber(100_000),
        fiber: looseNumber(100_000),
      })
      .optional(),
  ),
  dietaryTags: z.preprocess(blankToUndefined, z.array(z.string().max(60)).max(20).optional()),
  sourceUrl: looseText(2048),
})

export type ImportSaveInput = z.infer<typeof importSaveSchema>
