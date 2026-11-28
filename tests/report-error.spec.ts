/**
 * Report-an-error form — anonymous visitor path. A reader who spots a wrong
 * allergen entry must be able to tell us without an account.
 * Submitting writes one ErrorReport row to the staging DB per run.
 */
import { test, expect } from '@playwright/test'

test.describe('Report an error', () => {
  test.use({ storageState: { cookies: [], origins: [] } })

  test('anonymous visitor submits a report and sees the thank-you @smoke', async ({ page }) => {
    await page.goto('/report?from=/')
    const main = page.getByRole('main')
    await expect(main.getByTestId('report-form')).toBeVisible()
    await expect(main.getByTestId('report-page-url')).toHaveValue('/')

    await main.getByTestId('report-kind-content').check()
    await main.getByTestId('report-message').fill('E2E: the sesame entry lists tahini under the wrong allergen.')
    await main.getByTestId('report-email').fill('e2e-report@example.com')
    await main.getByTestId('report-submit').click()

    await expect(main.getByTestId('report-success')).toBeVisible()
  })

  test('home page footer links to the report form', async ({ page }) => {
    await page.goto('/')
    const link = page.getByRole('contentinfo').getByTestId('footer-report-error')
    await expect(link).toBeVisible()
    await expect(link).toHaveAttribute('href', '/report?from=%2F')
  })
})
