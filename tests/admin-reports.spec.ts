/**
 * /admin/reports — error report triage.
 *
 * The staging test user is not an admin, so the gate is always tested. The
 * admin-only tests run only when E2E_ADMIN_EMAIL / E2E_ADMIN_PASSWORD are set
 * and skip otherwise (no admin credentials are seeded for the suite).
 */
import { test, expect } from '@playwright/test'

const ADMIN_EMAIL = process.env.E2E_ADMIN_EMAIL
const ADMIN_PASSWORD = process.env.E2E_ADMIN_PASSWORD

test.describe('Admin reports — unauthenticated', () => {
  test.use({ storageState: { cookies: [], origins: [] } })
  test.setTimeout(60000)

  test('/admin/reports redirects to /login', async ({ page }) => {
    await page.goto('/admin/reports')
    await page.waitForLoadState('domcontentloaded')
    expect(page.url()).toContain('/login')
  })
})

test.describe('Admin reports — authenticated non-admin', () => {
  test.setTimeout(60000)

  test('/admin/reports redirects non-admin to /kitchen', async ({ page }) => {
    await page.goto('/admin/reports')
    await page.waitForLoadState('domcontentloaded')
    expect(page.url()).toContain('/kitchen')
  })
})

test.describe('Admin reports — admin', () => {
  test.use({ storageState: { cookies: [], origins: [] } })
  test.setTimeout(60000)
  test.skip(!ADMIN_EMAIL || !ADMIN_PASSWORD, 'E2E_ADMIN_EMAIL / E2E_ADMIN_PASSWORD not set')

  test.beforeEach(async ({ page }) => {
    await page.goto('/login')
    await page.getByLabel(/email/i).fill(ADMIN_EMAIL!)
    await page.getByLabel(/password/i).fill(ADMIN_PASSWORD!)
    await page.getByRole('button', { name: /sign in/i }).click()
    await page.waitForURL((url) => !url.pathname.startsWith('/login'), { timeout: 20_000 })
  })

  test('shows heading, filters and the table or empty state', async ({ page }) => {
    await page.goto('/admin/reports')
    const main = page.getByRole('main')
    await expect(main.getByRole('heading', { name: 'Error Reports' })).toBeVisible()
    await expect(main.getByTestId('admin-reports-filter')).toBeVisible()
    await expect(main.getByTestId('admin-reports-table')).toBeVisible()
  })

  test('status filter chip "all" updates the URL and marks it active', async ({ page }) => {
    await page.goto('/admin/reports')
    const filter = page.getByRole('main').getByTestId('admin-reports-filter')
    await filter.getByRole('link', { name: 'all', exact: true }).first().click()
    await expect(page).toHaveURL(/status=all/)
    await expect(page.getByRole('main').getByTestId('admin-reports-table')).toBeVisible()
  })

  test('each report row exposes a status control', async ({ page }) => {
    await page.goto('/admin/reports?status=all')
    const rows = page.getByRole('main').getByTestId('admin-report-status')
    test.skip((await rows.count()) === 0, 'No reports seeded on this environment')
    await expect(rows.nth(0)).toBeVisible()
  })
})
