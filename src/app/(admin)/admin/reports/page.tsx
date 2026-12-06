import Link from 'next/link'
import { prisma } from '@/lib/prisma'
import { requireAdmin } from '@/lib/admin'
import { formatDate, cn, safeLocalPath } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import ReportTriage from './report-triage'

export const metadata = { title: 'Error Reports — Admin — IngredientBot' }

const STATUSES = ['new', 'triaged', 'fixed', 'dismissed'] as const
const KINDS = ['content', 'bug'] as const
const PAGE_SIZE = 100

type SP = { status?: string; kind?: string }

function filterHref(current: SP, patch: SP) {
  const next = { ...current, ...patch }
  const qs = new URLSearchParams()
  if (next.status) qs.set('status', next.status)
  if (next.kind) qs.set('kind', next.kind)
  const s = qs.toString()
  return s ? `/admin/reports?${s}` : '/admin/reports'
}

function Chip({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'rounded-full border px-3 py-1 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        active ? 'border-primary bg-primary/10 text-primary font-medium' : 'border-border text-muted-foreground hover:text-foreground hover:bg-muted/50',
      )}
    >
      {children}
    </Link>
  )
}

export default async function AdminReportsPage({ searchParams }: { searchParams: Promise<SP> }) {
  // Defense-in-depth (see /admin/page.tsx). Reports carry reporter emails.
  await requireAdmin()
  const raw = await searchParams
  // Default view is the inbox (status=new); "all" clears the status filter.
  const status = raw.status === 'all' ? undefined : (STATUSES as readonly string[]).includes(raw.status ?? '') ? raw.status : 'new'
  const kind = (KINDS as readonly string[]).includes(raw.kind ?? '') ? raw.kind : undefined
  const current: SP = { status: status ?? 'all', kind }

  const where = { ...(status ? { status } : {}), ...(kind ? { kind } : {}) }
  const [reports, total] = await Promise.all([
    prisma.errorReport.findMany({ where, orderBy: { createdAt: 'desc' }, take: PAGE_SIZE }),
    prisma.errorReport.count({ where }),
  ])

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-foreground">Error Reports</h1>
      <p className="text-muted-foreground">
        {total} matching{total > PAGE_SIZE ? `, newest ${PAGE_SIZE} shown` : ''}. Allergen and ingredient reports come first in priority.
      </p>

      <div data-testid="admin-reports-filter" className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-muted-foreground">Status</span>
        <Chip href={filterHref(current, { status: 'all' })} active={!status}>all</Chip>
        {STATUSES.map((s) => (
          <Chip key={s} href={filterHref(current, { status: s })} active={status === s}>{s}</Chip>
        ))}
        <span className="ml-3 text-xs font-medium text-muted-foreground">Kind</span>
        <Chip href={filterHref(current, { kind: undefined })} active={!kind}>all</Chip>
        {KINDS.map((k) => (
          <Chip key={k} href={filterHref(current, { kind: k })} active={kind === k}>{k}</Chip>
        ))}
      </div>

      <div className="rounded-xl border border-border bg-card overflow-x-auto">
        <table data-testid="admin-reports-table" className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground">Date</th>
              <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground">Kind</th>
              <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground">Report</th>
              <th className="text-left px-4 py-2.5 text-xs font-medium text-muted-foreground">Triage</th>
            </tr>
          </thead>
          <tbody>
            {reports.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-10 text-center text-muted-foreground">No reports match.</td>
              </tr>
            ) : (
              reports.map((r) => (
                <tr key={r.id} className="border-b border-border/50 last:border-0 align-top">
                  <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">{formatDate(r.createdAt)}</td>
                  <td className="px-4 py-3">
                    <Badge variant={r.kind === 'content' ? 'default' : 'secondary'}>{r.kind}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    {/* FOU-911: re-check at render so rows stored before the write-side fix
                        cannot become an off-site link; an unsafe value shows as plain text. */}
                    {r.pageUrl && safeLocalPath(r.pageUrl) ? (
                      <Link href={safeLocalPath(r.pageUrl)!} className="rounded font-mono text-xs text-primary hover:underline break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                        {r.pageUrl}
                      </Link>
                    ) : r.pageUrl ? (
                      <span className="font-mono text-xs text-muted-foreground break-all">{r.pageUrl}</span>
                    ) : (
                      <span className="text-xs text-muted-foreground">no page given</span>
                    )}
                    <p className="mt-2 max-w-md whitespace-pre-wrap text-foreground">{r.message}</p>
                    <p className="mt-2 text-xs text-muted-foreground" title={r.userId ?? undefined}>
                      {r.email ?? 'anonymous'}{r.userId ? ' (signed in)' : ''}
                    </p>
                  </td>
                  <td className="px-4 py-3 min-w-[14rem]">
                    <ReportTriage id={r.id} initialStatus={r.status} initialNote={r.adminNote ?? ''} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
