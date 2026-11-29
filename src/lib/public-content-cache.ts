/**
 * FOU-852: cached Prisma reads for the four public content routes
 * (/allergens/[slug], /ingredients/[slug], /r/[slug], /recipes/[cuisine]).
 *
 * The pages must stay dynamic: the root layout reads headers() for the CSP
 * nonce, and an ISR page 500s on that (322dde6). So the cache lives here in the
 * data layer instead of on the page. The HTML still renders per request with a
 * fresh nonce; only the DB work is shared.
 *
 * chose unstable_cache over 'use cache' because 'use cache' needs
 * cacheComponents in next.config, which this site does not enable.
 *
 * unstable_cache JSON-serialises results: DateTime fields come back as ISO
 * strings despite their Prisma types. None of the pages read a date today —
 * keep it that way, or select the field and convert it explicitly.
 */
import { unstable_cache, revalidateTag } from 'next/cache'
import { prisma } from '@/lib/prisma'
import { OTHER_CUISINE_LABEL, slugifyCuisine } from '@/lib/recipe-format'

// Same period FOU-707's page-level `revalidate` used.
export const PUBLIC_CONTENT_REVALIDATE = 3600

export const allergenTag = (slug: string) => `allergen:${slug}`
export const ingredientTag = (slug: string) => `ingredient:${slug}`
export const publicRecipeTag = (slug: string) => `public-recipe:${slug}`
// Cuisine lists and related-recipe strips span many recipes, so they share one tag.
export const PUBLIC_RECIPE_LISTS_TAG = 'public-recipe-lists'

const opts = (tags: string[]) => ({ revalidate: PUBLIC_CONTENT_REVALIDATE, tags })

export function getAllergenBySlug(slug: string) {
  return unstable_cache(
    () => prisma.allergen.findUnique({ where: { slug } }),
    ['allergen-by-slug', slug],
    opts([allergenTag(slug)]),
  )()
}

export function getIngredientsWithAllergen(slug: string) {
  return unstable_cache(
    () =>
      prisma.ingredient.findMany({
        where: { allergenProfile: { has: slug } },
        select: { slug: true, name: true },
        orderBy: { name: 'asc' },
        take: 12,
      }),
    ['ingredients-with-allergen', slug],
    opts([allergenTag(slug)]),
  )()
}

// `description: { not: null }` is the PUBLISHED gate — see the page comment.
export function getPublishedIngredient(slug: string) {
  return unstable_cache(
    () => prisma.ingredient.findFirst({ where: { slug, description: { not: null } } }),
    ['published-ingredient', slug],
    opts([ingredientTag(slug)]),
  )()
}

export function getPublicRecipe(slug: string) {
  return unstable_cache(
    () => prisma.recipe.findUnique({ where: { publicSlug: slug, isPublic: true } }),
    ['public-recipe', slug],
    opts([publicRecipeTag(slug)]),
  )()
}

export function getRelatedPublicRecipes(recipeId: string, cuisine: string | null) {
  return unstable_cache(
    () =>
      prisma.recipe.findMany({
        where: {
          isPublic: true,
          publicSlug: { not: null },
          id: { not: recipeId },
          ...(cuisine ? { cuisine } : {}),
        },
        select: {
          publicSlug: true,
          title: true,
          cuisine: true,
          difficulty: true,
          prepTimeMin: true,
          cookTimeMin: true,
        },
        orderBy: { updatedAt: 'desc' },
        take: 4,
      }),
    ['related-public-recipes', recipeId, cuisine ?? ''],
    opts([PUBLIC_RECIPE_LISTS_TAG]),
  )()
}

const publicWhere = { isPublic: true as const, publicSlug: { not: null } }

/**
 * `cuisine` is free-text from the AI seeder, so a URL slug is resolved against
 * the distinct stored values rather than reversed by formula. Null = unknown slug.
 */
export function resolvePublicCuisine(slug: string) {
  return unstable_cache(
    async (): Promise<{ label: string; dbValue: string | null } | null> => {
      const groups = await prisma.recipe.groupBy({
        by: ['cuisine'],
        where: publicWhere,
        _count: { _all: true },
      })
      for (const g of groups) {
        const label = g.cuisine ?? OTHER_CUISINE_LABEL
        if (slugifyCuisine(label) === slug) return { label, dbValue: g.cuisine }
      }
      return null
    },
    ['resolve-public-cuisine', slug],
    opts([PUBLIC_RECIPE_LISTS_TAG]),
  )()
}

// chose a 120 cap over offset pagination because no cuisine is near that
// size today; revisit with cursor pagination if a cuisine outgrows it.
export function getPublicRecipesByCuisine(dbValue: string | null) {
  return unstable_cache(
    () =>
      prisma.recipe.findMany({
        where: { ...publicWhere, cuisine: dbValue },
        select: {
          publicSlug: true,
          title: true,
          description: true,
          cuisine: true,
          difficulty: true,
          prepTimeMin: true,
          cookTimeMin: true,
        },
        orderBy: { updatedAt: 'desc' },
        take: 120,
      }),
    // JSON.stringify keeps a null cuisine distinct from a literal "null" string.
    ['public-recipes-by-cuisine', JSON.stringify(dbValue)],
    opts([PUBLIC_RECIPE_LISTS_TAG]),
  )()
}

/**
 * Drop a public recipe's cached reads at once. Called when a recipe is shared,
 * unshared or deleted, so a revoked link stops serving immediately instead of
 * for up to an hour. `expire: 0` = expire now (route handlers can't use updateTag).
 */
export function invalidatePublicRecipe(slug: string | null | undefined) {
  if (slug) revalidateTag(publicRecipeTag(slug), { expire: 0 })
  revalidateTag(PUBLIC_RECIPE_LISTS_TAG, { expire: 0 })
}
