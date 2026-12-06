// Normalizes the "which page" field on the report-an-error form to a same-origin
// path. Accepts a bare path ("/allergens/sesame") or a full URL on one of this
// site's own hosts; anything else (other domains, javascript:, protocol-relative
// "//evil.com") returns null so it is never stored or rendered as a link.
import { safeLocalPath } from '@/lib/utils'

const OWN_HOSTS = new Set([
  'ingredientbot.com',
  'www.ingredientbot.com',
  'staging.ingredientbot.com',
  'localhost',
  '127.0.0.1',
])

export function normalizeReportPageUrl(raw: string | null | undefined, requestHost?: string | null): string | null {
  const value = (raw ?? '').trim()
  if (!value) return null
  if (value.startsWith('/')) {
    return safeLocalPath(value)?.slice(0, 2000) ?? null
  }
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null
    const hostOk = OWN_HOSTS.has(url.hostname) || (!!requestHost && url.host === requestHost)
    if (!hostOk) return null
    // Re-checked: "https://ingredientbot.com//evil.com" has an own host but its
    // pathname is "//evil.com", which a browser follows off-site when used as an href.
    return safeLocalPath(`${url.pathname}${url.search}${url.hash}`)?.slice(0, 2000) ?? null
  } catch {
    return null
  }
}
