import type { Metadata } from 'next'
import Link from 'next/link'
import { ChefHat } from 'lucide-react'
import { auth } from '@/lib/auth'
import { AllergyAwarenessNotice } from '@/components/allergy-awareness-notice'
import { CopyrightNotice } from '@/components/copyright-notice'
import { ReportErrorLink } from '@/components/report/report-error-link'
import { normalizeReportPageUrl } from '@/lib/report-page-url'
import { ReportForm } from './report-form'

export const metadata: Metadata = {
  title: 'Report an error — IngredientBot',
  description: 'Tell the IngredientBot team about wrong allergen or ingredient information, or something that is broken.',
  robots: { index: false, follow: false },
}

export default async function ReportPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string | string[] }>
}) {
  const { from } = await searchParams
  const initialPageUrl = normalizeReportPageUrl(Array.isArray(from) ? from[0] : from) ?? ''
  const session = await auth()
  const signedInEmail = session?.user?.email ?? null

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-4xl items-center px-4">
          <Link href="/" className="flex items-center gap-2 rounded hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <ChefHat className="h-6 w-6 text-primary" aria-hidden="true" />
            <span className="font-bold text-lg text-foreground">IngredientBot</span>
          </Link>
        </div>
      </header>

      <main id="main-content" className="mx-auto w-full max-w-2xl flex-1 px-4 py-12 sm:py-16">
        <h1 className="text-4xl font-bold tracking-tight text-foreground text-balance">Report an error</h1>
        <p className="mt-3 max-w-prose text-muted-foreground">
          Found an ingredient, allergen or recipe detail that looks wrong, or a part of the site that does not
          work? Tell us where and what.
        </p>
        <div className="mt-6 rounded-lg border-l-4 border-primary bg-primary/5 px-4 py-3 text-sm text-foreground dark:bg-primary/10">
          <p>
            <span className="font-semibold">Wrong allergen information is our top priority.</span> A person reads
            every report and checks the entry against its source. If you have a reaction, contact a doctor or
            emergency services first.
          </p>
        </div>
        <div className="mt-8 rounded-xl border border-border bg-card p-5 shadow-sm sm:p-8">
          <ReportForm initialPageUrl={initialPageUrl} signedInEmail={signedInEmail} />
        </div>
      </main>

      <footer className="border-t border-border py-6 text-center text-sm text-muted-foreground">
        <AllergyAwarenessNotice className="mb-5 px-4" />
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <Link href="/recipes" className="hover:text-foreground transition-colors">Recipes</Link>
          <Link href="/allergens" className="hover:text-foreground transition-colors">Allergens</Link>
          <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
          <Link href="/terms" className="hover:text-foreground transition-colors">Terms</Link>
          <ReportErrorLink />
        </div>
        <CopyrightNotice className="mt-3" />
      </footer>
    </div>
  )
}
