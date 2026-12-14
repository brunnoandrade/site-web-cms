import { getPayload, type Payload } from 'payload'
import config from '@/payload.config'
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'

import type { Tenant } from '@/payload-types'

/**
 * The website is told about what changes for visitors, even with a draft pending: the "previous
 * version" Payload hands to the hooks is then the draft, not what is on the site.
 * Requires Postgres and MinIO running.
 */

let payload: Payload
let tenant: Tenant
const run = `${Date.now()}`
const quiet = { disableRevalidate: true }
const sent: { paths: string[]; tags: string[] }[] = []

describe('revalidation of the live document', () => {
  beforeAll(async () => {
    payload = await getPayload({ config: await config })
    tenant = await payload.create({
      collection: 'tenants',
      context: quiet,
      data: {
        name: 'Revalidação',
        slug: `reval-${run}`,
        siteUrl: 'http://reval.local',
        domains: [{ domain: `${run}.reval.local` }],
      },
    })
  })

  afterAll(async () => {
    await payload.delete({
      collection: 'pages',
      context: quiet,
      where: { tenant: { equals: tenant.id } },
    })
    await payload.delete({ collection: 'tenants', id: tenant.id, context: quiet })
  })

  beforeEach(() => {
    sent.length = 0
    vi.stubGlobal('fetch', async (_url: string, init: { body: string }) => {
      sent.push(JSON.parse(init.body))
      return new Response('{}', { status: 200 })
    })
  })

  afterEach(() => vi.unstubAllGlobals())

  const publishedPage = async (slug: string) => {
    const page = await payload.create({
      collection: 'pages',
      context: quiet,
      data: {
        title: slug,
        slug,
        tenant: tenant.id,
        hero: { type: 'none' },
        _status: 'published',
      } as never,
    })
    return page.id
  }
  const saveDraft = (id: number, data: Record<string, unknown>, autosave = false) =>
    payload.update({ collection: 'pages', id, draft: true, autosave, data: data as never })
  const unpublish = (id: number) =>
    payload.update({ collection: 'pages', id, data: { _status: 'draft' } })
  const paths = () => sent.flatMap((body) => body.paths)
  const path = (slug: string) => `/reval-${run}/${slug}/`

  it.each([
    ['without a draft', null],
    ['with a saved draft', false],
    ['with an autosaved draft', true],
  ])('tells the site when a page is unpublished %s', async (_label, autosave) => {
    const slug = `off-${String(autosave)}`
    const id = await publishedPage(slug)
    if (autosave !== null) await saveDraft(id, { title: 'editado' }, autosave)
    sent.length = 0

    await unpublish(id)

    expect(paths()).toContain(path(slug))
  })

  it('tells the site about the old address when the slug changes after a draft', async () => {
    const id = await publishedPage('antigo')
    await saveDraft(id, { slug: 'novo', generateSlug: false })
    sent.length = 0

    await payload.update({
      collection: 'pages',
      id,
      data: { slug: 'novo', generateSlug: false, _status: 'published' } as never,
    })

    expect(paths()).toEqual(expect.arrayContaining([path('antigo'), path('novo')]))
  })

  it('says nothing while drafts are saved over a published page', async () => {
    const id = await publishedPage('quieta')

    await saveDraft(id, { title: 'um' }, true)
    await saveDraft(id, { title: 'dois' })

    expect(sent).toHaveLength(0)
  })
})
