import { expect, test } from '@playwright/test'

/**
 * Main routes of the website, per tenant. Requires the CMS with the dev bootstrap content
 * (npm run bootstrap:dev) and the website on :3000.
 */

const DIGIO = 'http://localhost:3000'
const UBER_CONTA = 'http://uberconta.localhost:3000'

test.describe('website', () => {
  test('home of each tenant', async ({ page }) => {
    await page.goto(`${DIGIO}/`)
    await expect(page).toHaveTitle(/Digio/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')

    await page.goto(`${UBER_CONTA}/`)
    await expect(page).toHaveTitle(/Uber Conta/)
  })

  test('pages render the blocks', async ({ page }) => {
    await page.goto(`${DIGIO}/`)
    await expect(page.getByRole('heading', { name: 'Do que você precisa?' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Perguntas Frequentes' })).toBeVisible()
    await page.getByText('O Digio é confiável?').click()
    await expect(page.getByText('instituição financeira do Grupo Bradesco')).toBeVisible()
  })

  test('adds the trailing slash in one hop, keeping the query string', async ({ request }) => {
    const res = await request.get(`${DIGIO}/central-de-ajuda?utm_source=e2e`, { maxRedirects: 0 })
    expect(res.status()).toBe(308)
    // Same-site redirects use a relative Location.
    expect(new URL(res.headers().location!, DIGIO).toString()).toBe(
      `${DIGIO}/central-de-ajuda/?utm_source=e2e`,
    )
  })

  test('unknown pages and hosts answer 404', async ({ request }) => {
    expect((await request.get(`${DIGIO}/nao-existe/`)).status()).toBe(404)
    expect((await request.get('http://desconhecido.localhost:3000/')).status()).toBe(404)
  })

  test('sitemaps and robots.txt per tenant', async ({ request }) => {
    const robots = await (await request.get(`${UBER_CONTA}/robots.txt`)).text()
    expect(robots).toContain(`Sitemap: ${UBER_CONTA}/sitemap.xml`)
    expect(await (await request.get(`${DIGIO}/pages-sitemap.xml`)).text()).toContain(
      `${DIGIO}/central-de-ajuda/`,
    )
    // /sitemap.xml lists the URLs directly, not just the child sitemaps.
    const all = await (await request.get(`${DIGIO}/sitemap.xml`)).text()
    expect(all).toContain('<urlset')
    expect(all).toContain(`${DIGIO}/central-de-ajuda/`)
  })

  test('blog keeps the WordPress URLs', async ({ page, request }) => {
    await page.goto(`${DIGIO}/blog/`)
    const firstPost = page.locator('article h3 a').first()
    const href = await firstPost.getAttribute('href')
    expect(href).toMatch(/^\/blog\/[^/]+\/[^/]+\/$/)

    await page.goto(`${DIGIO}${href}`)
    await expect(page.locator('h1')).toBeVisible()

    const [, category] = href!.split('/').filter(Boolean)
    expect((await request.get(`${DIGIO}/blog/${category}/`)).status()).toBe(200)

    // The same post under another category goes to its canonical URL.
    const slug = href!.split('/').filter(Boolean).pop()
    const wrong = await request.get(`${DIGIO}/blog/categoria-errada-${Date.now()}/${slug}/`, {
      maxRedirects: 0,
    })
    expect([404, 308]).toContain(wrong.status())

    expect((await request.get(`${DIGIO}/blog/page/999/`)).status()).toBe(404)
    expect((await request.get(`${DIGIO}/posts/`)).status()).toBe(404)
  })

  test('help center keeps the current URLs (/central-de-ajuda/<topico>/<pergunta>/)', async ({
    page,
    request,
  }) => {
    await page.goto(`${DIGIO}/central-de-ajuda/`)
    await expect(page.locator('h1')).toHaveText('Qual sua dúvida?')

    await page.getByRole('link', { name: /Cartão Digio/ }).click()
    await expect(page).toHaveURL(`${DIGIO}/central-de-ajuda/cartao-digio/`)

    // Any question of the topic: the questions differ between the bootstrap demo content and the
    // load of the current site (npm run digio:help), which replaces the topic's list.
    const question = page.locator('main a[href^="/central-de-ajuda/cartao-digio/"]').first()
    const href = await question.getAttribute('href')
    expect(href).toMatch(/^\/central-de-ajuda\/cartao-digio\/[a-z0-9-]+\/$/)
    await question.click()
    await expect(page).toHaveURL(`${DIGIO}${href}`)
    await expect(page.getByRole('navigation', { name: 'Trilha de navegação' })).toContainText(
      'Cartão Digio',
    )

    expect((await request.get(`${DIGIO}/central-de-ajuda/cartao-digio/nao-existe/`)).status()).toBe(
      404,
    )
  })
})
