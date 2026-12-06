import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export function getBaseUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`
  }
  return 'http://localhost:3010'
}

/**
 * Serialize a JS value for embedding inside a `<script type="application/ld+json">`.
 * Plain JSON.stringify leaves `</script>`, U+2028, U+2029 untouched, which lets
 * attacker-controlled strings (e.g. AI-generated recipe titles) break out of the
 * script tag and execute arbitrary JS.
 */
export function safeJsonLdString(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')
}

/**
 * Returns `raw` only when it is a same-origin path ("/kitchen?x=1"), else null.
 * Guards every place a caller-supplied string becomes a navigation target (the
 * login `?next=` param, report links in the admin inbox). Rejects "//host" and
 * "/\\host" (protocol-relative), absolute and javascript: URLs, and any control
 * character — browsers strip tab/newline while parsing, so "/\t/evil.com"
 * would otherwise resolve to "//evil.com".
 */
export function safeLocalPath(raw: string | null | undefined): string | null {
  if (!raw || !raw.startsWith('/')) return null
  if (raw.startsWith('//') || raw.includes('\\')) return null
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u001f\u007f]/.test(raw)) return null
  return raw
}
