/**
 * Takes the pictures of the blocks: the cards of /admin/design-system and, in Pages, the ones of
 * the "add block" drawer and of the style picker of the blocks. Needs the app running and PREVIEW_SECRET. Run it when the home, the
 * header, the footer or the look of a block changes, and commit the files.
 *
 * Usage: npm run design-system:thumbs [tenant=digio] [block=archive] [url=http://localhost:3000]
 * `tenant` limits the catalog cards; the drawer pictures always look at every property.
 * `block` takes only the drawer and style pictures of that block.
 */
import 'dotenv/config'

import { createHash } from 'node:crypto'
import { mkdir, readdir, readFile, unlink, writeFile } from 'node:fs/promises'
import path from 'node:path'

import { chromium, type Browser, type Page } from '@playwright/test'
import sharp from 'sharp'

import { themeBlocks } from '../src/blocks/themeBlocks'
import {
  pictureGroup,
  styledBlocks,
  stylePictureName,
  stylesGroup,
} from '../src/lib/designSystem/blockThumbnails'
import { thumbnailName } from '../src/lib/designSystem/thumbnails'
import { createPreviewToken } from '../src/routes/previewToken'

const args = Object.fromEntries(process.argv.slice(2).map((arg) => arg.split('=')))
const api: string = args.url ?? process.env.SERVER_URL ?? 'http://localhost:3000'
const secret = process.env.PREVIEW_SECRET
if (!secret) throw new Error('PREVIEW_SECRET is not set')

/** Order the properties are looked at for the drawer pictures. */
const preferred = ['digio']

// Public, so the pictures load like any other file of the app (see the proxy matcher).
const folder = path.resolve('public/brand/design-system')
const manifestFile = path.resolve('src/lib/designSystem/thumbnails.json')
const manifest: Record<string, Record<string, string>> = JSON.parse(
  await readFile(manifestFile, 'utf8'),
)

type Tenant = {
  id: number
  slug: string
  siteUrl: string
  trailingSlash?: boolean | null
  themePreset?: string | null
}
const response = await fetch(`${api}/api/tenants?depth=0&limit=100`)
if (!response.ok) throw new Error(`Could not list the properties: HTTP ${response.status}`)
const { docs } = (await response.json()) as { docs: Tenant[] }
const rank = (tenant: Tenant) => {
  const index = preferred.indexOf(tenant.slug)
  return index < 0 ? preferred.length : index
}
const tenants = docs.sort((a, b) => rank(a) - rank(b))

/** Address of a sample of the catalog, in the property's URL form. */
const catalogPath = (tenant: Tenant, sample = '') => {
  const slash = tenant.trailingSlash === false ? '' : '/'
  return `/preview-design-system${sample ? `/${sample}` : ''}${slash}`
}

/** A page of the property's website in draft mode, opened through the admin's signed link. */
const openCatalog = async (browser: Browser, tenant: Tenant, height: number) => {
  const page = await browser.newPage({
    viewport: { width: 1280, height },
    reducedMotion: 'reduce',
  })
  const target = catalogPath(tenant)
  const token = createPreviewToken(secret, { host: new URL(tenant.siteUrl).host, path: target })
  const query = new URLSearchParams({ path: target, previewToken: token })
  await page.goto(`${tenant.siteUrl}/next/preview/?${query}`, { timeout: 120_000 })
  return page
}

/**
 * Pictures an address as a 480px wide card of the given proportion and saves it under
 * `public/brand/design-system/<directory>`. Null when the address does not exist.
 */
const capture = async (
  page: Page,
  url: string,
  { directory, name, cardHeight }: { directory: string; name: string; cardHeight: number },
  maxContent?: number,
) => {
  const result = await page.goto(url, { timeout: 120_000 })
  if (!result?.ok()) return null

  // Neither the site's admin bar nor the badge of the dev server.
  await page.addStyleTag({ content: '.admin-bar, nextjs-portal { display: none !important; }' })
  // Images and web fonts of the first screen.
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(2500)

  // Short samples (header, shortcut bar) are cut at their height and centred, each margin in the
  // color of the nearest line, instead of leaving most of the card empty.
  const screen = Math.round((cardHeight * 1280) / 480)
  const content = maxContent ?? (await page.locator('main').first().boundingBox())?.height ?? screen
  const height = Math.round(Math.min(Math.max(content, 1), screen))
  const shot = await page.screenshot({
    clip: { x: 0, y: 0, width: 1280, height },
  })
  const small = await sharp(shot).resize({ width: 480 }).removeAlpha().toBuffer()
  const smallHeight = (await sharp(small).metadata()).height!
  /** One line of the picture's left edge stretched to a margin. */
  const margin = (line: number, size: number) =>
    sharp(small)
      .extract({ left: 0, top: line, width: 1, height: 1 })
      .resize(480, size, { fit: 'fill' })
      .toBuffer()
  const above = Math.max(0, Math.floor((cardHeight - smallHeight) / 2))
  const below = Math.max(0, cardHeight - smallHeight - above)
  const parts = [{ input: small, left: 0, top: above }]
  if (above > 0) parts.push({ input: await margin(0, above), left: 0, top: 0 })
  if (below > 0) {
    const input = await margin(smallHeight - 1, below)
    parts.push({ input, left: 0, top: above + smallHeight })
  }
  const picture = await sharp({
    create: { width: 480, height: cardHeight, channels: 3, background: '#ffffff' },
  })
    .composite(parts)
    .webp({ quality: 72 })
    .toBuffer()

  await mkdir(path.join(folder, directory), { recursive: true })
  await writeFile(path.join(folder, directory, `${name}.webp`), picture)
  console.log(`${directory}: ${name} (${Math.round(picture.length / 1024)} KB)`)
  // The version changes with the picture: files in public/brand are cached for 30 days.
  const version = createHash('sha256').update(picture).digest('hex').slice(0, 8)
  return `/brand/design-system/${directory}/${name}.webp?v=${version}`
}

const browser = await chromium.launch()
try {
  // Cards of the catalog (16:10), one per sample of each property.
  const cards = args.block
    ? []
    : tenants.filter((item) => !args.tenant || item.slug === args.tenant)
  for (const tenant of cards) {
    const page = await openCatalog(browser, tenant, 800)
    const list = await page.locator('[data-samples]').getAttribute('data-samples')
    const pictures: Record<string, string> = {}
    for (const sample of JSON.parse(list ?? '[]') as string[]) {
      const address = sample.startsWith('/') ? sample : catalogPath(tenant, sample)
      const picture = await capture(
        page,
        `${tenant.siteUrl}${address}`,
        { directory: tenant.slug, name: thumbnailName(sample), cardHeight: 300 },
        sample.startsWith('header') ? 150 : undefined,
      )
      if (picture) pictures[sample] = picture
    }
    manifest[tenant.slug] = pictures
    // Pictures of samples that no longer exist.
    const kept = new Set(Object.keys(pictures).map((sample) => `${thumbnailName(sample)}.webp`))
    const directory = path.join(folder, tenant.slug)
    for (const file of await readdir(directory)) {
      if (file.endsWith('.webp') && !kept.has(file)) await unlink(path.join(directory, file))
    }
    await page.close()
  }

  // Drawer of the Pages collection (3:2, as Payload asks): one per block, taken on a property of
  // a theme that offers it, and one per theme for the shared blocks.
  const wanted = new Set(
    Object.entries(themeBlocks).flatMap(([theme, blocks]) =>
      blocks
        .filter((block) => !args.block || block === args.block)
        .map((block) => `${pictureGroup(block, theme)}/${block}`),
    ),
  )
  for (const tenant of tenants) {
    const theme = tenant.themePreset ?? 'digio'
    const page = await openCatalog(browser, tenant, 854)
    for (const block of themeBlocks[theme as keyof typeof themeBlocks] ?? []) {
      const group = pictureGroup(block, theme)
      if (!wanted.has(`${group}/${block}`)) continue
      const picture = await capture(
        page,
        `${tenant.siteUrl}${catalogPath(tenant, `block-${block}`)}`,
        { directory: group, name: block, cardHeight: 320 },
      )
      if (!picture) continue
      manifest[group] = { ...manifest[group], [block]: picture }
      wanted.delete(`${group}/${block}`)
    }
    await page.close()
  }
  if (wanted.size > 0) {
    console.log(`No published page uses: ${[...wanted].join(', ')} (kept the previous picture)`)
  }

  // Style picker: one per look of a block, from the first property whose pages use it.
  const taken = new Set<string>()
  for (const tenant of tenants) {
    const response = await fetch(`${api}/api/pages?depth=0&limit=500`)
    if (!response.ok) throw new Error(`Could not list the pages: HTTP ${response.status}`)
    const { docs: pages } = (await response.json()) as {
      docs: { tenant: number; layout?: { blockType: string; variant?: string | null }[] }[]
    }
    const looks = pages
      .filter((item) => item.tenant === tenant.id)
      .flatMap((item) => item.layout ?? [])
      .filter((item) => styledBlocks.includes(item.blockType) && item.variant)
      .filter((item) => !args.block || item.blockType === args.block)
    const page = await openCatalog(browser, tenant, 854)
    for (const { blockType, variant } of looks) {
      const name = stylePictureName(blockType, variant!)
      if (taken.has(name)) continue
      const picture = await capture(
        page,
        `${tenant.siteUrl}${catalogPath(tenant, `style-${name}`)}`,
        { directory: stylesGroup, name, cardHeight: 320 },
      )
      if (!picture) continue
      manifest[stylesGroup] = { ...manifest[stylesGroup], [name]: picture }
      taken.add(name)
    }
    await page.close()
  }
} finally {
  await browser.close()
}

await writeFile(manifestFile, `${JSON.stringify(manifest, null, 2)}\n`)
