import { createHash, timingSafeEqual } from 'crypto'

/**
 * True only for `Authorization: Bearer <CRON_SECRET>` — the exact form Vercel Cron and
 * /api/admin/trigger-cron send. A bare secret without the prefix is refused, and the
 * comparison is constant-time.
 *
 * chose hashing both sides over comparing raw buffers because timingSafeEqual throws on
 * unequal lengths, and an early length check would leak the secret's length.
 */
export function isCronAuthorized(authorization: string | null, secret: string | undefined): boolean {
  if (!secret || !authorization || !authorization.startsWith('Bearer ')) return false
  const given = createHash('sha256').update(authorization.slice('Bearer '.length)).digest()
  const expected = createHash('sha256').update(secret).digest()
  return timingSafeEqual(given, expected)
}
