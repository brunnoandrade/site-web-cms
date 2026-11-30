/**
 * Replaces the provisory links of the Digio home, header and footer with the current site's
 * addresses, keeping everything else (docs/digio-home-links.md). Documents with an unpublished
 * draft are skipped. Usage: npm run digio:links [dry-run]
 */
import config from '@payload-config'
import { getPayload, type Where } from 'payload'

import { withFooterLinks, withHeaderLinks, withHomeLinks } from '../src/endpoints/seed/digio-links'
import { revalidateAllWeb } from '../src/utilities/revalidateWeb'

const dryRun = process.argv.includes('dry-run')
const payload = await getPayload({ config })

const {
  docs: [tenant],
} = await payload.find({ collection: 'tenants', where: { slug: { equals: 'digio' } }, limit: 1 })
if (!tenant) throw new Error('Tenant digio not found')

const targets = [
  { collection: 'pages', fields: ['hero', 'layout'], apply: withHomeLinks },
  { collection: 'header', fields: ['cta', 'promo', 'navItems'], apply: withHeaderLinks },
  { collection: 'footer', fields: ['socials', 'columns', 'serviceGroups'], apply: withFooterLinks },
] as const

/** Paths of the links that still point to the home itself ("/"). */
const pendingLinks = (value: unknown, path = ''): string[] =>
  value && typeof value === 'object'
    ? Object.entries(value).flatMap(([key, child]) =>
        (key === 'url' || key === 'linkUrl') && child === '/'
          ? [`${path} (${(value as { label?: string }).label ?? key})`]
          : pendingLinks(child, `${path}.${key}`),
      )
    : []

/** Every `url`/`linkUrl` of a document, to report what changed. */
const urls = (value: unknown): string[] =>
  value && typeof value === 'object'
    ? Object.entries(value).flatMap(([key, child]) =>
        (key === 'url' || key === 'linkUrl') && typeof child === 'string' ? [child] : urls(child),
      )
    : []

for (const { collection, fields, apply } of targets) {
  const where: Where = {
    and: [
      { tenant: { equals: tenant.id } },
      ...(collection === 'pages' ? [{ slug: { equals: 'home' } } as Where] : []),
    ],
  }
  const find = async (draft: boolean) =>
    (await payload.find({ collection, where, limit: 1, depth: 0, draft })).docs[0] as unknown as
      (Record<string, unknown> & { id: number }) | undefined

  const latest = await find(true)
  if (!latest) {
    payload.logger.warn(`${collection}: not found`)
    continue
  }
  if (latest._status === 'draft') {
    payload.logger.warn(`${collection}: has an unpublished draft, skipped`)
    continue
  }

  const next = apply(latest)
  const before = urls(fields.map((field) => latest[field]))
  const after = urls(fields.map((field) => next[field]))
  const changed = after.filter((url, index) => url !== before[index]).length
  const pending = fields.flatMap((field) => pendingLinks(next[field], field))
  payload.logger.info(
    `${collection}: ${changed} links updated; still "/": ${pending.join(', ') || 'none'}`,
  )

  if (!dryRun && changed > 0) {
    await payload.update({
      collection,
      id: latest.id,
      data: {
        ...Object.fromEntries(fields.map((field) => [field, next[field]])),
        _status: 'published',
      } as never,
    })
  }
}

if (!dryRun) await revalidateAllWeb().catch(() => undefined)
process.exit(0)
