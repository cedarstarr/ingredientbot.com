/**
 * FOU-852: the public content routes stay dynamic for the CSP nonce, so these
 * cached reads are the only thing standing between a page hit and the DB.
 * What matters: each read is keyed and tagged per slug, revalidates hourly, and
 * a share/unshare/delete expires the recipe's tags immediately.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'

const { unstableCache, revalidateTag, prismaMock } = vi.hoisted(() => ({
  unstableCache: vi.fn(),
  revalidateTag: vi.fn(),
  prismaMock: {
    allergen: { findUnique: vi.fn() },
    ingredient: { findMany: vi.fn(), findFirst: vi.fn() },
    recipe: { findUnique: vi.fn(), findMany: vi.fn(), groupBy: vi.fn() },
  },
}))

vi.mock('next/cache', () => ({ unstable_cache: unstableCache, revalidateTag }))
vi.mock('@/lib/prisma', () => ({ prisma: prismaMock }))

const mod = await import('@/lib/public-content-cache')

function lastCacheCall() {
  const [, keyParts, opts] = unstableCache.mock.calls.at(-1)!
  return { keyParts, opts }
}

beforeEach(() => {
  vi.clearAllMocks()
  // Pass-through: the wrapped function runs immediately, so the query is observable.
  unstableCache.mockImplementation((fn: () => unknown) => fn)
})

describe('cached reads', () => {
  it('allergen read is keyed and tagged by slug, hourly', async () => {
    prismaMock.allergen.findUnique.mockResolvedValue({ slug: 'milk' })
    await expect(mod.getAllergenBySlug('milk')).resolves.toEqual({ slug: 'milk' })
    expect(prismaMock.allergen.findUnique).toHaveBeenCalledWith({ where: { slug: 'milk' } })
    const { keyParts, opts } = lastCacheCall()
    expect(keyParts).toContain('milk')
    expect(opts).toEqual({ revalidate: mod.PUBLIC_CONTENT_REVALIDATE, tags: ['allergen:milk'] })
    expect(mod.PUBLIC_CONTENT_REVALIDATE).toBe(3600)
  })

  it('related ingredients share the allergen tag', async () => {
    prismaMock.ingredient.findMany.mockResolvedValue([])
    await mod.getIngredientsWithAllergen('milk')
    expect(prismaMock.ingredient.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: { allergenProfile: { has: 'milk' } } }),
    )
    expect(lastCacheCall().opts.tags).toEqual(['allergen:milk'])
  })

  it('ingredient read keeps the published (description not null) gate', async () => {
    prismaMock.ingredient.findFirst.mockResolvedValue(null)
    await mod.getPublishedIngredient('salt')
    expect(prismaMock.ingredient.findFirst).toHaveBeenCalledWith({
      where: { slug: 'salt', description: { not: null } },
    })
    expect(lastCacheCall().opts.tags).toEqual(['ingredient:salt'])
  })

  it('public recipe read requires isPublic and is tagged by slug', async () => {
    prismaMock.recipe.findUnique.mockResolvedValue(null)
    await mod.getPublicRecipe('abc')
    expect(prismaMock.recipe.findUnique).toHaveBeenCalledWith({ where: { publicSlug: 'abc', isPublic: true } })
    expect(lastCacheCall().opts.tags).toEqual(['public-recipe:abc'])
  })

  it('related recipes filter by cuisine only when known', async () => {
    prismaMock.recipe.findMany.mockResolvedValue([])
    await mod.getRelatedPublicRecipes('r1', 'Thai')
    expect(prismaMock.recipe.findMany.mock.calls[0][0].where).toMatchObject({ id: { not: 'r1' }, cuisine: 'Thai' })
    await mod.getRelatedPublicRecipes('r1', null)
    expect(prismaMock.recipe.findMany.mock.calls[1][0].where).not.toHaveProperty('cuisine')
    expect(lastCacheCall().opts.tags).toEqual([mod.PUBLIC_RECIPE_LISTS_TAG])
  })

  it('resolves a cuisine slug against stored values, null cuisine as Other', async () => {
    prismaMock.recipe.groupBy.mockResolvedValue([
      { cuisine: 'Georgian', _count: { _all: 2 } },
      { cuisine: null, _count: { _all: 1 } },
    ])
    await expect(mod.resolvePublicCuisine('georgian')).resolves.toEqual({ label: 'Georgian', dbValue: 'Georgian' })
    await expect(mod.resolvePublicCuisine('other')).resolves.toEqual({ label: 'Other', dbValue: null })
    await expect(mod.resolvePublicCuisine('nope')).resolves.toBeNull()
  })

  it('cuisine recipe list keys null distinctly from the string "null"', async () => {
    prismaMock.recipe.findMany.mockResolvedValue([])
    await mod.getPublicRecipesByCuisine(null)
    const nullKey = lastCacheCall().keyParts
    await mod.getPublicRecipesByCuisine('null')
    expect(lastCacheCall().keyParts).not.toEqual(nullKey)
  })
})

describe('invalidatePublicRecipe', () => {
  it('expires the recipe tag and the list tag immediately', () => {
    mod.invalidatePublicRecipe('abc')
    expect(revalidateTag).toHaveBeenCalledWith('public-recipe:abc', { expire: 0 })
    expect(revalidateTag).toHaveBeenCalledWith(mod.PUBLIC_RECIPE_LISTS_TAG, { expire: 0 })
  })

  it('still expires the lists when the recipe had no slug', () => {
    mod.invalidatePublicRecipe(null)
    expect(revalidateTag).toHaveBeenCalledTimes(1)
    expect(revalidateTag).toHaveBeenCalledWith(mod.PUBLIC_RECIPE_LISTS_TAG, { expire: 0 })
  })
})
