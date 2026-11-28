'use client'

import { useState } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

type Kind = 'content' | 'bug'

const KINDS: { value: Kind; label: string; hint: string; testId: string }[] = [
  {
    value: 'content',
    label: 'Something on this page is wrong',
    hint: 'An allergen, ingredient, quantity or recipe step that is incorrect',
    testId: 'report-kind-content',
  },
  {
    value: 'bug',
    label: 'Something is broken',
    hint: 'A button, search or page that does not work',
    testId: 'report-kind-bug',
  },
]

export function ReportForm({ initialPageUrl, signedInEmail }: { initialPageUrl: string; signedInEmail: string | null }) {
  const [kind, setKind] = useState<Kind>('content')
  const [message, setMessage] = useState('')
  const [email, setEmail] = useState('')
  const [pageUrl, setPageUrl] = useState(initialPageUrl)
  const [website, setWebsite] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    if (message.trim().length < 10) {
      setError('Please give a little more detail (10 characters minimum).')
      return
    }
    setSubmitting(true)
    try {
      const res = await fetch('/api/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind, message, email: signedInEmail ? undefined : email, pageUrl, website }),
      })
      if (res.ok) {
        setDone(true)
        return
      }
      if (res.status === 429) {
        setError('Too many reports from this connection. Please try again in an hour.')
        return
      }
      const data = await res.json().catch(() => null)
      setError(data?.error ?? 'Something went wrong sending your report. Please try again.')
    } catch {
      setError('Could not reach the server. Check your connection and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (done) {
    return (
      <div data-testid="report-success" role="status" className="flex flex-col items-start gap-3">
        <CheckCircle2 className="h-8 w-8 text-primary" aria-hidden="true" />
        <h2 className="text-xl font-semibold text-foreground">Thank you, we have it.</h2>
        <p className="text-muted-foreground">
          A person will check it. If you left an email address we may write back with a question.
        </p>
      </div>
    )
  }

  return (
    <form data-testid="report-form" onSubmit={onSubmit} noValidate className="space-y-6">
      <fieldset className="space-y-3">
        <legend className="text-sm font-medium text-foreground">What kind of problem?</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {KINDS.map((k) => (
            <label
              key={k.value}
              className={cn(
                'flex cursor-pointer gap-3 rounded-lg border p-4 transition-colors focus-within:ring-2 focus-within:ring-ring',
                kind === k.value ? 'border-primary bg-primary/5 dark:bg-primary/10' : 'border-border hover:bg-muted/50',
              )}
            >
              <input
                type="radio"
                name="kind"
                value={k.value}
                checked={kind === k.value}
                onChange={() => setKind(k.value)}
                data-testid={k.testId}
                className="mt-1 h-4 w-4 accent-primary focus-visible:outline-none"
              />
              <span>
                <span className="block text-sm font-medium text-foreground">{k.label}</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">{k.hint}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="space-y-2">
        <Label htmlFor="report-page-url">Which page?</Label>
        <Input
          id="report-page-url"
          data-testid="report-page-url"
          value={pageUrl}
          onChange={(e) => setPageUrl(e.target.value)}
          placeholder="/allergens/sesame"
          maxLength={2000}
          className="focus-visible:ring-2"
        />
        <p className="text-xs text-muted-foreground">A path on ingredientbot.com or the full address. Leave blank if it is not about one page.</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="report-message">What is wrong?</Label>
        <Textarea
          id="report-message"
          data-testid="report-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          minLength={10}
          maxLength={5000}
          rows={6}
          placeholder={kind === 'content' ? 'Which ingredient or allergen, what the page says, and what is correct.' : 'What you did, what you expected, and what happened instead.'}
          className="focus-visible:ring-2"
        />
        <p className="text-xs text-muted-foreground">{message.length} / 5000</p>
      </div>

      {signedInEmail ? (
        <p className="text-sm text-muted-foreground">
          We will reply to <span className="font-medium text-foreground">{signedInEmail}</span> if we need more detail.
        </p>
      ) : (
        <div className="space-y-2">
          <Label htmlFor="report-email">Your email (optional)</Label>
          <Input
            id="report-email"
            data-testid="report-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            maxLength={320}
            className="focus-visible:ring-2"
          />
          <p className="text-xs text-muted-foreground">Only if you would like a reply.</p>
        </div>
      )}

      {/* Honeypot: off-screen, unfocusable, hidden from assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="report-website">Website</label>
        <input id="report-website" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>

      {error && (
        <p data-testid="report-error" role="alert" className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {error}
        </p>
      )}

      <Button type="submit" data-testid="report-submit" disabled={submitting} className="w-full sm:w-auto focus-visible:ring-2">
        {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />}
        Send report
      </Button>
    </form>
  )
}
