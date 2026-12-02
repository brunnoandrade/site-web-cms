import type { CollectionSlug, File, Payload, PayloadRequest } from 'payload'
import { readFile } from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

import type { Tenant, User } from '@/payload-types'

import { seedUberConta } from './uber-conta'
import { seedCatalog } from './catalog'
import { image1 } from './image-1'
import { image2 } from './image-2'
import { imageHero1 } from './image-hero-1'

const dirname = path.dirname(fileURLToPath(import.meta.url))

// Only this tenant's documents are removed and recreated; other tenants are untouched.
// Order matters: documents that reference others are removed first, media last.
const tenantCollections: CollectionSlug[] = [
  'pages',
  'posts',
  'search',
  'header',
  'footer',
  'help-topics',
  'faqs',
  'help-categories',
  'authors',
  'categories',
  'media',
]

// Blog categories the seed needs: the ones of the example posts (digio-posts.ts) and the ones the
// "Aprenda" menu links to (digio-links.ts). Same slugs as WordPress. The other current categories
// (games, meu-digio) are created by the blog migration.
const categories = [
  { title: 'Empréstimos', slug: 'emprestimos' },
  { title: 'Notícias', slug: 'noticias' },
  { title: 'Salvando Grana', slug: 'salvando-grana' },
  { title: 'Segurança', slug: 'seguranca' },
]

/** Property with the demo blog and help center; Uber Conta has its own content. */
const MAIN_TENANT = 'digio'

// Skips the website revalidation webhook: the website may not be running while seeding.
const context = { disableRevalidate: true }

/** Replaces the content of one tenant with the demo content of the template. */
export const seed = async ({
  payload,
  req,
  tenant,
}: {
  payload: Payload
  req: PayloadRequest
  tenant: Tenant
}): Promise<void> => {
  payload.logger.info(`Seeding tenant "${tenant.slug}"...`)

  const byTenant = { tenant: { equals: tenant.id } }

  payload.logger.info(`— Clearing the tenant's content...`)

  for (const collection of tenantCollections) {
    await payload.db.deleteMany({ collection, req, where: byTenant })
    if (payload.collections[collection].config.versions) {
      await payload.db.deleteVersions({
        collection,
        req,
        where: { 'version.tenant': { equals: tenant.id } },
      })
    }
  }

  const withTenant = <T extends object>(data: T) => ({ ...data, tenant: tenant.id })

  payload.logger.info(`— Seeding demo user...`)

  // Local account kept for the SSO collision test (docker/keycloak: sso.colisao).
  await upsertDemoUser(payload, req, tenant)

  payload.logger.info(`— Seeding media...`)

  const [image1Buffer, image2Buffer, hero1Buffer] = await Promise.all([
    readSeedFile('image-post1.webp'),
    readSeedFile('image-post2.webp'),
    readSeedFile('image-hero1.webp'),
  ])

  const image1Doc = await payload.create({
    collection: 'media',
    req,
    data: withTenant(image1),
    file: image1Buffer,
  })
  const image2Doc = await payload.create({
    collection: 'media',
    req,
    data: withTenant(image2),
    file: image2Buffer,
  })
  const imageHomeDoc = await payload.create({
    collection: 'media',
    req,
    data: withTenant(imageHero1),
    file: hero1Buffer,
  })

  // The main property (digio) gets the demo blog and help center.
  if (tenant.slug === 'uber-conta') {
    await seedUberConta({
      payload,
      req,
      tenant,
      images: [imageHomeDoc, image1Doc, image2Doc],
      context,
    })
    payload.logger.info(`Seeded tenant "${tenant.slug}" successfully!`)
    return
  }

  if (tenant.slug !== MAIN_TENANT) {
    throw new Error(`No seed content for tenant "${tenant.slug}"`)
  }

  await Promise.all(
    categories.map((category) =>
      payload.create({ collection: 'categories', req, context, data: withTenant(category) }),
    ),
  )

  // The demo posts of the Digio blog (and the blog blocks of the home and the credit page) come
  // from seedDigioHome, run after this seed.

  payload.logger.info(`— Seeding header and footer...`)

  await payload.create({
    collection: 'header',
    req,
    context,
    data: withTenant({
      _status: 'published' as const,
      enableCta: true,
      cta: { type: 'custom' as const, label: 'Abrir conta', url: '/' },
      navItems: [
        { link: { type: 'custom' as const, label: 'Cartão', url: '/' } },
        { link: { type: 'custom' as const, label: 'Ajuda', url: '/central-de-ajuda/' } },
        { link: { type: 'custom' as const, label: 'Blog', url: '/blog/' } },
      ],
    }),
  })
  await payload.create({
    collection: 'footer',
    req,
    context,
    data: withTenant({
      _status: 'published' as const,
      columns: [
        {
          title: 'Produtos',
          links: [
            { link: { type: 'custom' as const, label: 'Cartão de crédito', url: '/' } },
            { link: { type: 'custom' as const, label: 'Conta digital', url: '/' } },
            {
              link: { type: 'custom' as const, label: 'Empréstimo pessoal', url: '/' },
            },
          ],
        },
        {
          title: 'Ajuda',
          links: [
            {
              link: {
                type: 'custom' as const,
                label: 'Central de ajuda',
                url: '/central-de-ajuda/',
              },
            },
          ],
        },
        {
          title: 'Digio',
          links: [
            { link: { type: 'custom' as const, label: 'Blog', url: '/blog/' } },
            {
              link: {
                type: 'custom' as const,
                label: 'Site atual',
                newTab: true,
                url: 'https://www.digio.com.br/',
              },
            },
          ],
        },
      ],
      legalText:
        'Banco Digio S.A. Conteúdo de demonstração do ambiente local. Produtos sujeitos a análise de crédito e às condições vigentes.',
    }),
  })

  payload.logger.info(`— Seeding FAQs and help center...`)

  // The home comes from seedDigioHome (digio-home.ts), run after this seed.
  await seedCatalog({ payload, req, tenant, context })

  payload.logger.info(`Seeded tenant "${tenant.slug}" successfully!`)
}

/** Local demo account shared by all tenants; it gets an `editor` row on each seeded tenant. */
async function upsertDemoUser(
  payload: Payload,
  req: PayloadRequest,
  tenant: Tenant,
): Promise<User> {
  const email = 'demo-author@example.com'
  const { docs } = await payload.find({
    collection: 'users',
    req,
    depth: 0,
    where: { email: { equals: email } },
  })

  if (!docs[0]) {
    return payload.create({
      collection: 'users',
      req,
      data: {
        name: 'Demo Author',
        email,
        password: crypto.randomUUID(),
        tenants: [{ tenant: tenant.id, roles: ['editor'] }],
      },
    })
  }

  const tenants = docs[0].tenants ?? []
  const hasTenant = tenants.some((row) =>
    typeof row.tenant === 'object' ? row.tenant.id === tenant.id : row.tenant === tenant.id,
  )
  if (hasTenant) return docs[0]

  return payload.update({
    collection: 'users',
    id: docs[0].id,
    req,
    data: { tenants: [...tenants, { tenant: tenant.id, roles: ['editor'] }] },
  })
}

async function readSeedFile(name: string): Promise<File> {
  const data = await readFile(path.resolve(dirname, name))

  return {
    name,
    data,
    mimetype: 'image/webp',
    size: data.byteLength,
  }
}
