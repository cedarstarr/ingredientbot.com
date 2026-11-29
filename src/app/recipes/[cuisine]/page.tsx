import { notFound } from 'next/navigation'
import { resolvePublicCuisine, getPublicRecipesByCuisine } from '@/lib/public-content-cache'
import { cache } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { BrowseShell, RecipeCard, EmptyState } from '@/components/recipes/browse-shell'

// FOU-466: no `revalidate` — the root layout's headers()/cookies() reads force
// every route dynamic (FOU-431), so it could never take effect here. No
// generateStaticParams either: an empty list marks the route ● SSG, and every
// request then 500s with DYNAMIC_SERVER_USAGE (same bug as /allergens/[slug]).
export const dynamic = 'force-dynamic'

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ingredientbot.com'

interface Props {
  params: Promise<{ cuisine: string }>
}

// cache() dedupes between generateMetadata and the page render; the reads are
// cached across requests in the data layer (FOU-852).
const resolveCuisine = cache((slug: string) => resolvePublicCuisine(slug))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { cuisine: slug } = await params
  const resolved = await resolveCuisine(slug)

  if (!resolved) return { title: 'Cuisine Not Found — IngredientBot' }

  const description = `AI-generated ${resolved.label} recipes shared by IngredientBot users — full ingredients, steps, and nutrition estimates.`

  return {
    title: `${resolved.label} Recipes — IngredientBot`,
    description,
    alternates: {
      canonical: `${baseUrl}/recipes/${slug}`,
    },
  }
}

export default async function RecipesCuisinePage({ params }: Props) {
  const { cuisine: slug } = await params
  const resolved = await resolveCuisine(slug)

  // Unknown cuisine slug 404s for real rather than rendering an empty page —
  // a stale/guessed slug is not the same thing as a cuisine with zero recipes
  // (which is a legitimate empty state, handled by EmptyState below).
  if (!resolved) notFound()

  const recipes = await getPublicRecipesByCuisine(resolved.dbValue)

  return (
    <BrowseShell>
      <div className="mb-8">
        <Link
          href="/recipes"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-3"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All cuisines
        </Link>
        <h1 className="text-3xl font-bold text-foreground text-balance" data-testid="recipes-browse-heading">
          {resolved.label} recipes
        </h1>
        <p className="mt-2 text-muted-foreground">
          {recipes.length} AI-generated {recipes.length === 1 ? 'recipe' : 'recipes'} shared by IngredientBot users.
        </p>
      </div>
      {recipes.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((r) => (
            <RecipeCard key={r.publicSlug} recipe={r} />
          ))}
        </div>
      )}
    </BrowseShell>
  )
}
