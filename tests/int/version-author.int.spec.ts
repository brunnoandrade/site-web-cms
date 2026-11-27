import { getPayload, type Payload } from 'payload'
import config from '@/payload.config'
import type { Tenant, User } from '@/payload-types'

import { afterAll, beforeAll, describe, expect, it } from 'vitest'

/**
 * Every version says who made it, including the cases where Payload rewrites the latest version
 * (autosave and unpublish). Requires Postgres and MinIO running.
 */

let payload: Payload
const run = `${Date.now()}`
let tenant: Tenant
let ana: User
let bruno: User

// The website revalidation webhook is not under test. A new object per call: Payload writes on it
// (e.g. `isRestoringVersion`), and a shared one would leak into the next operation.
const context = () => ({ disableRevalidate: true })

const as = (user: User, query: Record<string, string> = {}) => ({
  context: context(),
  overrideAccess: false,
  req: { query },
  user: { ...user, collection: 'users' as const },
})

const createUser = (name: string) =>
  payload.create({
    collection: 'users',
    data: {
      name,
      email: `${name.toLowerCase()}-${run}@author.local`,
      password: 'Test-12345!',
      tenants: [{ tenant: tenant.id, roles: ['editor'] }],
    } as never,
  })

const createPage = (user: User, slug: string, status: 'draft' | 'published') =>
  payload.create({
    collection: 'pages',
    data: {
      tenant: tenant.id,
      title: 'v1',
      slug: `${slug}-${run}`,
      template: 'noHero',
      layout: [],
      _status: status,
    } as never,
    draft: status === 'draft',
    ...as(user),
  })

/** Newest first: [title, author name]. */
const history = async (id: number) => {
  const { docs } = await payload.findVersions({
    collection: 'pages',
    where: { parent: { equals: id } },
    sort: '-updatedAt',
    pagination: false,
    depth: 0,
  })
  return docs.map((doc) => [doc.version.title, doc.version.lastChangedByName?.split(' (')[0]])
}

describe('version authorship', () => {
  const pages: number[] = []

  beforeAll(async () => {
    payload = await getPayload({ config: await config })
    tenant = await payload.create({
      collection: 'tenants',
      data: {
        name: 'Author',
        slug: `author-${run}`,
        siteUrl: 'http://author.local',
        domains: [{ domain: `author-${run}.local` }],
      },
      context: context(),
    })
    ana = await createUser('Ana')
    bruno = await createUser('Bruno')
  })

  afterAll(async () => {
    for (const id of pages) await payload.delete({ collection: 'pages', id, context: context() })
    await payload.delete({
      collection: 'users',
      where: { email: { like: `-${run}@author.local` } },
    })
    await payload.delete({ collection: 'tenants', id: tenant.id, context: context() })
  })

  const autosave = (user: User, id: number, title: string) =>
    payload.update({
      collection: 'pages',
      id,
      data: { title },
      draft: true,
      autosave: true,
      ...as(user, { autosave: 'true' }),
    })

  it('autosave never overwrites the version of someone else', async () => {
    const page = await createPage(ana, 'autosave', 'draft')
    pages.push(page.id)

    await autosave(ana, page.id, 'ana 1')
    await autosave(ana, page.id, 'ana 2')
    await autosave(bruno, page.id, 'bruno 1')
    await autosave(bruno, page.id, 'bruno 2')

    expect(await history(page.id)).toEqual([
      ['bruno 2', 'Bruno'],
      ['ana 2', 'Ana'],
      ['v1', 'Ana'],
    ])
  })

  it('unpublish keeps the version that was published, with its author', async () => {
    const page = await createPage(ana, 'unpublish', 'published')
    pages.push(page.id)

    await payload.update({
      collection: 'pages',
      id: page.id,
      data: { _status: 'draft' },
      unpublishAllLocales: true,
      ...as(bruno, { unpublishAllLocales: 'true' }),
    })

    expect(await history(page.id)).toEqual([
      ['v1', 'Bruno'],
      ['v1', 'Ana'],
    ])
  })

  it('restoring a version is signed by who restored it', async () => {
    const page = await createPage(ana, 'restore', 'published')
    pages.push(page.id)
    const { docs } = await payload.findVersions({
      collection: 'pages',
      where: { parent: { equals: page.id } },
    })

    await payload.restoreVersion({ collection: 'pages', id: docs[0].id, ...as(bruno) })

    expect((await history(page.id))[0]).toEqual(['v1', 'Bruno'])
  })

  it('the author cannot be forged through the API', async () => {
    const page = await createPage(ana, 'forge', 'draft')
    pages.push(page.id)

    await payload.update({
      collection: 'pages',
      id: page.id,
      data: { lastChangedByName: 'Outra pessoa', lastChangedBy: bruno.id },
      draft: true,
      ...as(ana),
    })

    expect((await history(page.id))[0][1]).toBe('Ana')
  })

  it('the public API does not expose who changed a published page', async () => {
    const page = await createPage(ana, 'public', 'published')
    pages.push(page.id)

    const doc = await payload.findByID({ collection: 'pages', id: page.id, overrideAccess: false })

    expect(doc.lastChangedByName).toBeUndefined()
    expect(doc.lastChangedBy).toBeUndefined()
  })

  it('changes made by scripts are signed as the system', async () => {
    const page = await createPage(ana, 'system', 'published')
    pages.push(page.id)

    await payload.update({
      collection: 'pages',
      id: page.id,
      data: { title: 'v2' },
      context: context(),
    })

    expect((await history(page.id))[0]).toEqual(['v2', 'Sistema'])
  })
})
