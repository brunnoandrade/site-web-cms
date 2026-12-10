import { expect, test, type Page } from '@playwright/test'
import { getPayload, type Payload } from 'payload'

import config from '../../src/payload.config.js'
import { login } from '../helpers/login'

/** The SEO role in the admin: content fields locked, the SEO tab editable and publishable. */

const run = `${Date.now()}`
const password = `E2e-${run}-Seo!`
const user = { email: `seo-${run}@seo-e2e.local`, password }
const context = () => ({ disableRevalidate: true })
const shots = process.env.E2E_SHOTS

let payload: Payload
let tenantID: number
let pageID: number
let postID: number

const read = (draft = false) =>
  payload.findByID({ collection: 'pages', id: pageID, draft, depth: 0, context: context() })

const shot = async (page: Page, name: string) => {
  if (shots) await page.screenshot({ path: `${shots}/${name}.png` })
}

const openSeoTab = (page: Page) => page.getByRole('button', { name: 'SEO', exact: true }).click()

const publish = (page: Page) => page.locator('#action-save').click()

test.describe.serial('SEO role in the admin', () => {
  test.beforeAll(async () => {
    payload = await getPayload({ config })
    const tenant = await payload.create({
      collection: 'tenants',
      data: {
        name: `Seo e2e ${run}`,
        slug: `seo-e2e-${run}`,
        siteUrl: 'http://seo-e2e.local',
        domains: [{ domain: `seo-e2e-${run}.local` }],
      },
      context: context(),
    })
    tenantID = tenant.id
    await payload.create({
      collection: 'users',
      data: { ...user, name: 'SEO e2e', tenants: [{ tenant: tenantID, roles: ['seo'] }] } as never,
    })
    const doc = await payload.create({
      collection: 'pages',
      data: {
        tenant: tenantID,
        title: 'Original',
        slug: `seo-e2e-${run}`,
        template: 'noHero',
        layout: [],
        _status: 'published',
      } as never,
      context: context(),
    })
    pageID = doc.id
    const category = await payload.create({
      collection: 'categories',
      data: { tenant: tenantID, title: 'Categoria', slug: `cat-${run}` } as never,
      context: context(),
    })
    const post = await payload.create({
      collection: 'posts',
      data: {
        tenant: tenantID,
        title: 'Post',
        slug: `post-${run}`,
        category: category.id,
        content: {
          root: {
            type: 'root',
            direction: 'ltr',
            format: '',
            indent: 0,
            version: 1,
            children: [
              {
                type: 'paragraph',
                version: 1,
                children: [{ type: 'text', text: 'Texto', version: 1 }],
              },
            ],
          },
        },
        _status: 'published',
      } as never,
      context: context(),
    })
    postID = post.id
  })

  // By tenant, so that a setup that failed half way leaves nothing behind either.
  test.afterAll(async () => {
    for (const collection of ['posts', 'pages', 'categories'] as const) {
      await payload.delete({
        collection,
        where: { tenant: { equals: tenantID } },
        context: context(),
      })
    }
    await payload.delete({ collection: 'users', where: { email: { equals: user.email } } })
    await payload.delete({ collection: 'tenants', id: tenantID, context: context() })
  })

  test('locks the content and publishes the SEO tab', async ({ page }) => {
    await login({ page, user })
    await page.goto(`/admin/collections/pages/${pageID}`)

    await expect(page.locator('#field-title')).toBeDisabled()
    await expect(page.locator('#field-slug')).toBeDisabled()
    await shot(page, '1-content-locked')

    await openSeoTab(page)
    const title = page.locator('#field-meta__title')
    await expect(title).toBeEnabled()
    await title.fill('Título para buscadores')
    await shot(page, '2-seo-tab')
    await expect.poll(async () => (await read(true)).meta?.title).toBe('Título para buscadores')
    await publish(page)

    await expect.poll(async () => (await read()).meta?.title).toBe('Título para buscadores')
    expect((await read()).title).toBe('Original')
    expect((await read())._status).toBe('published')
    await shot(page, '3-published')
  })

  test('refuses to publish while content is pending', async ({ page }) => {
    await payload.update({
      collection: 'pages',
      id: pageID,
      data: { title: 'Inacabado' },
      draft: true,
      context: context(),
    })

    await login({ page, user })
    await page.goto(`/admin/collections/pages/${pageID}`)
    await openSeoTab(page)
    await page.locator('#field-meta__title').fill('Outro título')
    await expect.poll(async () => (await read(true)).meta?.title).toBe('Outro título')
    await publish(page)

    await expect(page.getByText('Há conteúdo ainda não publicado')).toBeVisible()
    await shot(page, '4-publish-refused')
    expect((await read()).title).toBe('Original')
    expect((await read()).meta?.title).toBe('Título para buscadores')
  })

  test('offers no way to unpublish that works', async ({ page }) => {
    await login({ page, user })
    await page.goto(`/admin/collections/pages/${pageID}`)

    const unpublish = page.locator('#action-unpublish')
    const offered = await unpublish
      .waitFor({ timeout: 5000 })
      .then(() => true)
      .catch(() => false)
    console.log('unpublish offered:', offered)
    await shot(page, '5-unpublish')
    if (offered) {
      await unpublish.click()
      await page.getByRole('button', { name: /confirmar/i }).click()
      await expect(page.locator('.toast-error').first()).toBeVisible()
      await shot(page, '6-unpublish-refused')
    }
    expect((await read())._status).toBe('published')
  })

  test('locks the content of posts and publishes their SEO tab', async ({ page }) => {
    await login({ page, user })
    await page.goto(`/admin/collections/posts/${postID}`)

    await expect(page.locator('#field-title')).toBeDisabled()
    await shot(page, '7-post-locked')
    await openSeoTab(page)
    await page.locator('#field-meta__title').fill('Post nos buscadores')
    const readPost = (draft = false) =>
      payload.findByID({ collection: 'posts', id: postID, draft, depth: 0, context: context() })
    await expect.poll(async () => (await readPost(true)).meta?.title).toBe('Post nos buscadores')
    await publish(page)
    await expect.poll(async () => (await readPost()).meta?.title).toBe('Post nos buscadores')
    expect((await readPost()).title).toBe('Post')
  })
})
