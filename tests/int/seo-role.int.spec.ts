import { getPayload, type Payload } from 'payload'
import config from '@/payload.config'
import type { Page, Tenant, User } from '@/payload-types'

import { afterAll, beforeAll, describe, expect, it } from 'vitest'

/** The SEO role changes the SEO tab only. Requires Postgres and MinIO running. */

let payload: Payload
const run = `${Date.now()}`
let tenant: Tenant
let seo: User
let editor: User

const context = () => ({ disableRevalidate: true })

const as = (user: User) => ({
  context: context(),
  overrideAccess: false,
  user: { ...user, collection: 'users' as const },
})

const createUser = (role: 'seo' | 'editor') =>
  payload.create({
    collection: 'users',
    data: {
      name: role,
      email: `${role}-${run}@seo.local`,
      password: 'Test-12345!',
      tenants: [{ tenant: tenant.id, roles: [role] }],
    } as never,
  })

describe('SEO role', () => {
  const pages: number[] = []

  const createPage = async (slug: string, status: 'draft' | 'published') => {
    const page = await payload.create({
      collection: 'pages',
      data: {
        tenant: tenant.id,
        title: 'original',
        slug: `${slug}-${run}`,
        template: 'noHero',
        layout: [],
        _status: status,
      } as never,
      draft: status === 'draft',
      ...as(editor),
    })
    pages.push(page.id)
    return page
  }

  const update = (user: User, id: number, data: Partial<Page>, draft = false) =>
    payload.update({ collection: 'pages', id, data, draft, ...as(user) })

  const read = (id: number, draft = false) =>
    payload.findByID({ collection: 'pages', id, draft, depth: 0, context: context() })

  beforeAll(async () => {
    payload = await getPayload({ config: await config })
    tenant = await payload.create({
      collection: 'tenants',
      data: {
        name: 'Seo',
        slug: `seo-${run}`,
        siteUrl: 'http://seo.local',
        domains: [{ domain: `seo-${run}.local` }],
      },
      context: context(),
    })
    seo = await createUser('seo')
    editor = await createUser('editor')
  })

  afterAll(async () => {
    for (const id of pages) await payload.delete({ collection: 'pages', id, context: context() })
    await payload.delete({ collection: 'users', where: { email: { like: `-${run}@seo.local` } } })
    await payload.delete({ collection: 'tenants', id: tenant.id, context: context() })
  })

  it('publishes SEO changes and discards content changes', async () => {
    const { id } = await createPage('publish', 'published')

    await update(seo, id, { title: 'hacked', slug: 'hacked', meta: { title: 'seo' } }, true)
    await update(seo, id, { meta: { title: 'seo 2' }, _status: 'published' })

    const live = await read(id)
    expect(live.title).toBe('original')
    expect(live.slug).toBe(`publish-${run}`)
    expect(live.meta?.title).toBe('seo 2')
    expect(live._status).toBe('published')
  })

  it('publishes when the only difference is the date the admin fills in by itself', async () => {
    const { id } = await createPage('date', 'published')
    await update(editor, id, { publishedAt: new Date().toISOString() }, true)

    await update(seo, id, { meta: { title: 'seo' }, _status: 'published' })

    expect((await read(id)).meta?.title).toBe('seo')
  })

  it('only saves a draft while someone else has unpublished content', async () => {
    const { id } = await createPage('pending', 'published')
    await update(editor, id, { title: 'unfinished' }, true)

    await expect(
      update(seo, id, { meta: { title: 'seo' }, _status: 'published' }),
    ).rejects.toThrow()
    await update(seo, id, { meta: { title: 'seo' } }, true)

    expect((await read(id)).title).toBe('original')
    expect((await read(id, true)).meta?.title).toBe('seo')
  })

  it('does not publish a never published document', async () => {
    const { id } = await createPage('new', 'draft')

    await expect(update(seo, id, { _status: 'published' })).rejects.toThrow()
    expect((await read(id))._status).toBe('draft')
  })

  it('does not unpublish', async () => {
    const { id } = await createPage('unpublish', 'published')

    await expect(update(seo, id, { _status: 'draft' })).rejects.toThrow()
    // With a draft pending, a write with no status would put that draft status on the live document.
    await update(editor, id, { title: 'unfinished' }, true)
    await expect(update(seo, id, { meta: { title: 'seo' } })).rejects.toThrow()
    expect((await read(id))._status).toBe('published')
  })

  it('does not restore versions', async () => {
    const { id } = await createPage('restore', 'published')
    const { docs } = await payload.findVersions({
      collection: 'pages',
      where: { parent: { equals: id } },
    })

    await expect(
      payload.restoreVersion({ collection: 'pages', id: docs[0].id, ...as(seo) }),
    ).rejects.toThrow()
  })

  it('leaves editors as before', async () => {
    const { id } = await createPage('editor', 'published')

    await update(editor, id, { title: 'changed', _status: 'published' })
    expect((await read(id)).title).toBe('changed')
    await update(editor, id, { _status: 'draft' })
    expect((await read(id))._status).toBe('draft')
  })
})
