'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

// Client island so the server-rendered footers can carry the current page into
// /report?from=… without each page threading its own pathname through.
export function ReportErrorLink({ className }: { className?: string }) {
  const pathname = usePathname()
  const href = pathname && pathname !== '/report' ? `/report?from=${encodeURIComponent(pathname)}` : '/report'
  return (
    <Link
      href={href}
      data-testid="footer-report-error"
      className={cn(
        'rounded hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        className,
      )}
    >
      Report an error
    </Link>
  )
}
