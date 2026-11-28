import type { Metadata } from 'next'
import Link from 'next/link'
import { ChefHat } from 'lucide-react'
import { AllergyAwarenessNotice } from '@/components/allergy-awareness-notice'
import { CopyrightNotice } from '@/components/copyright-notice'
import { ReportErrorLink } from '@/components/report/report-error-link'

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ingredientbot.com'

export const metadata: Metadata = {
  title: 'Privacy Policy — IngredientBot',
  description: 'How IngredientBot collects, uses, and protects your data when you use our AI recipe assistant.',
  alternates: {
    canonical: `${baseUrl}/privacy`,
  },
  openGraph: {
    title: 'Privacy Policy — IngredientBot',
    description: 'How IngredientBot collects, uses, and protects your data when you use our AI recipe assistant.',
    siteName: 'IngredientBot',
  },
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-4xl items-center px-4">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <ChefHat className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg text-foreground">IngredientBot</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-16">
        <div className="mb-10">
          <h1 className="text-4xl font-bold tracking-tight text-foreground text-balance mb-3">
            Privacy Policy
          </h1>
          <p className="text-sm text-muted-foreground">Last updated: March 2026</p>
        </div>

        <div className="prose prose-neutral dark:prose-invert max-w-none space-y-10 text-foreground">

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">What we collect</h2>
            <ul className="space-y-2 text-muted-foreground list-disc list-inside">
              <li><strong className="text-foreground">Account information</strong> — your email address and a securely hashed password when you sign up.</li>
              <li><strong className="text-foreground">Recipes you generate and save</strong> — recipe content and the ingredients you used are stored in our database so you can access them later.</li>
              <li><strong className="text-foreground">Ingredient inputs</strong> — the ingredients you enter in the kitchen are sent to third-party AI providers (see &quot;AI disclosure&quot; below) to generate recipe suggestions, and photos you upload for ingredient recognition are sent to Google.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">How we use it</h2>
            <ul className="space-y-2 text-muted-foreground list-disc list-inside">
              <li>Generate AI-powered recipe suggestions based on your ingredients.</li>
              <li>Save and display your recipe history within your account.</li>
              <li>Send transactional account emails such as welcome messages and password reset links.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">AI disclosure</h2>
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-6">
              <p className="text-foreground">
                The ingredients you enter in the kitchen are sent to a shared AI service we operate, which passes them to a third-party AI model provider to generate recipe suggestions. If that service is unavailable, they are sent directly to <strong>Groq</strong>. This data leaves our servers and is processed by those providers. Please review{' '}
                <a
                  href="https://groq.com/privacy-policy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline underline-offset-4 hover:opacity-80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Groq&apos;s privacy policy
                </a>{' '}
                to understand how they handle API inputs.
              </p>
              <p className="mt-3 text-foreground">
                If you upload a photo of your fridge or pantry, the image is sent to <strong>Google&apos;s Gemini API</strong> to recognise the ingredients in it. See{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline underline-offset-4 hover:opacity-80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Google&apos;s privacy policy
                </a>
                .
              </p>
              <p className="mt-3 text-muted-foreground text-sm">
                Do not enter sensitive personal information (health conditions, allergies requiring medical management, etc.) in the ingredient input field.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">Third-party services</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { name: 'Shared AI service / Groq', role: 'AI recipe generation from your ingredient inputs' },
                { name: 'Google (Gemini)', role: 'Recognising ingredients in photos you upload' },
                { name: 'ZeptoMail', role: 'Transactional email delivery (welcome, password reset)' },
                { name: 'Railway', role: 'Database hosting for your account and recipe data' },
                { name: 'Vercel', role: 'Application hosting and edge infrastructure' },
              ].map(service => (
                <div key={service.name} className="rounded-lg border border-border bg-card p-4">
                  <p className="font-medium text-foreground">{service.name}</p>
                  <p className="text-sm text-muted-foreground mt-1">{service.role}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">Data retention</h2>
            <p className="text-muted-foreground">
              Your account information and saved recipes are retained until you delete your account. You can delete your account at any time from your{' '}
              <Link href="/settings" className="text-primary underline underline-offset-4 hover:opacity-80">
                Settings page
              </Link>.
              Upon deletion, your data is permanently removed from our systems.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">Your rights</h2>
            <ul className="space-y-2 text-muted-foreground list-disc list-inside">
              <li>Delete your account at any time from your Settings page.</li>
              <li>Request a copy of or deletion of your data by emailing us.</li>
              <li>Opt out of any marketing emails via the unsubscribe link in any email we send.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">Contact</h2>
            <p className="text-muted-foreground">
              Questions about this policy or your data? Email us at{' '}
              <a
                href="mailto:hello@ingredientbot.com"
                className="text-primary underline underline-offset-4 hover:opacity-80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                hello@ingredientbot.com
              </a>.
            </p>
          </section>

        </div>
      </main>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        <AllergyAwarenessNotice className="mb-6 px-4" />
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <Link href="/terms" className="hover:text-foreground transition-colors">Terms</Link>
          <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
          <ReportErrorLink />
        </div>
        <CopyrightNotice className="mt-3" />
      </footer>
    </div>
  )
}
