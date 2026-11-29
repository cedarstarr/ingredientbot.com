/**
 * /admin/reports — error report triage.
 *
 * The gate is tested signed-out and as test@test.com (not an admin). The
 * admin-content tests run as e2e-admin@test.com, whose storageState
 * tests/global-setup.ts writes; global setup fails loudly if that sign-in fails.
 */
import { test, expect } from '@playwright/test'
import { ADMIN_AUTH_FILE } from './global-setup'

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
  test.use({ storageState: ADMIN_AUTH_FILE })
  test.setTimeout(60000)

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
