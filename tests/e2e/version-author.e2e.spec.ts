import { expect, test } from '@playwright/test'
import { getPayload } from 'payload'
import config from '../../src/payload.config.js'
import { login } from '../helpers/login'
import { cleanupTestUser, seedTestUser, testUser } from '../helpers/seedUser'

/**
 * The author is added to Payload's own history screens (src/versionAuthor): this fails if a
 * Payload upgrade changes them.
 */
test.describe('version authorship in the admin', () => {
  let pageID: number

  test.beforeAll(async () => {
    await seedTestUser()
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'users',
      where: { email: { equals: testUser.email } },
    })
    const user = { ...docs[0]!, collection: 'users' as const }
    const { docs: tenants } = await payload.find({ collection: 'tenants', limit: 1 })
    const context = () => ({ disableRevalidate: true })
    const page = await payload.create({
      collection: 'pages',
      draft: true,
      user,
      context: context(),
      data: {
        tenant: tenants[0]!.id,
        title: 'v1',
        slug: `history-${Date.now()}`,
        template: 'noHero',
        layout: [],
      } as never,
    })
    pageID = page.id
    await payload.update({
      collection: 'pages',
      id: pageID,
      data: { title: 'v2' },
      draft: true,
      user,
      context: context(),
    })
  })

  test.afterAll(async () => {
    const payload = await getPayload({ config })
    await payload.delete({
      collection: 'pages',
      id: pageID,
      context: { disableRevalidate: true },
    })
    await cleanupTestUser()
  })

  test('the version list and the comparison say who made each change', async ({ page }) => {
    await login({ page, user: testUser })
    await page.goto(`/admin/collections/pages/${pageID}/versions`)
    await expect(page.getByText('Alterado por')).toBeVisible()
    await expect(page.locator('tbody').getByText(testUser.email)).toHaveCount(2)
    await page.screenshot({ path: process.env.SHOTS ? `${process.env.SHOTS}/list.png` : undefined })

    await page.locator('tbody a').first().click()
    await expect(page.getByText(testUser.email).first()).toBeVisible()
    await expect(page.getByText(/^por /).first()).toBeVisible()
    await page.waitForLoadState('networkidle')
    await page.screenshot({
      path: process.env.SHOTS ? `${process.env.SHOTS}/version.png` : undefined,
    })
  })
})
