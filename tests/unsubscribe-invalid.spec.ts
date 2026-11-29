/**
 * /unsubscribe/[token] — invalid token only (valid tokens are per-user and not seedable).
 * The page calls notFound() for a malformed or unknown token.
 */
import { test, expect } from '@playwright/test'

test.describe('Unsubscribe — invalid token', () => {
  test.use({ storageState: { cookies: [], origins: [] } })
  test.setTimeout(60000)

  test('unknown token returns 404 and no unsubscribe form', async ({ page }) => {
    const res = await page.goto('/unsubscribe/not-a-real-token')
    expect(res?.status()).toBe(404)
    await expect(page.getByTestId('unsubscribe-card')).toHaveCount(0)
    await expect(page.getByTestId('unsubscribe-confirm')).toHaveCount(0)
  })
})
