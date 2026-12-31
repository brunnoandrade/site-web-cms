import type { Post } from '@/payload-types'
import type { Metadata } from 'next'

import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import React, { cache } from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { RenderHero } from '@/heros/RenderHero'
import { findOne } from '@/lib/cms'
import { getHeroGlow } from '@/lib/heroGlow'
import { requireTenant } from '@/lib/tenant'
import { pathsOf } from '@/lib/urlStyle'
import { generateMeta } from '@/utilities/generateMeta'
import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { getArchivePosts, pickedPosts } from '@/blocks/ArchiveBlock/data'
import { JsonLd } from '@/components/JsonLd'
import { SiteChrome } from '@/components/SiteChrome'
import { SkipLink } from '@/components/SiteChrome/SkipLink'
import { getLayout } from '@/layouts'
import { faqPageNode, webPageNode } from '@/lib/jsonld'
import { LivePreviewPage } from '@/components/LivePreviewPage'
import { getCMSPublicURL } from '@/utilities/getURL'

// Pages are rendered on the first request and cached per tenant (ISR), then refreshed by the
// CMS revalidation webhook. Nothing is prerendered at build time: the build has no CMS access.
export function generateStaticParams() {
  return []
}

type Args = {
  params: Promise<{
    tenant: string
    slug?: string[]
  }>
}

// Joins the catch-all segments; the root ('/') maps to the 'home' page.
const toPageSlug = (segments?: string[]) =>
  segments && segments.length > 0 ? segments.map(decodeURIComponent).join('/') : 'home'

export default async function Page({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { tenant: tenantSlug, slug: segments } = await paramsPromise
  const tenant = await requireTenant(tenantSlug)
  const slug = toPageSlug(segments)
  const page = await queryPageBySlug({ tenant: tenant.slug, slug })

  // Redirects are answered earlier, by the proxy (src/proxy.ts).
  if (!page) notFound()

  const { hero, layout, template } = page
  const bare = template === 'landing'
  // The dark hero pulls itself up under the fixed header (-mt-24); without a header it would be
  // cut off at the top, so a bare page gives it the space back.
  const heroOffset = bare && hero?.type === 'brand' ? 'pt-24' : undefined

  if (draft) {
    const archivePosts: Record<string, Post[]> = {}
    await Promise.all(
      layout.map(async (block) => {
        if (block.blockType !== 'archive' || !block.id) return
        archivePosts[block.id] = await getArchivePosts({ ...block, tenant: tenant.slug }).catch(
          () => pickedPosts(block.selectedDocs),
        )
      }),
    )

    // Menu and footer are rendered here and shown or hidden by the client, which follows the
    // template of the unsaved form.
    const { Header, Footer } = getLayout(tenant.layout)
    return (
      <LivePreviewPage
        initialData={page}
        cmsURL={getCMSPublicURL()}
        tenant={tenant.slug}
        archivePosts={archivePosts}
        header={
          <>
            <SkipLink />
            <Header tenant={tenant.slug} />
          </>
        }
        footer={<Footer tenant={tenant.slug} whatsapp={page.whatsapp} />}
      />
    )
  }

  return (
    <SiteChrome tenant={tenant.slug} bare={bare} whatsapp={page.whatsapp}>
      <article className={heroOffset}>
        {template !== 'noHero' && <RenderHero {...hero} />}
        <RenderBlocks
          blocks={layout}
          tenant={tenant.slug}
          archive={ArchiveBlock}
          glow={await getHeroGlow(hero)}
          hero={template !== 'noHero' ? hero : undefined}
        />
      </article>
      <JsonLd
        data={[
          webPageNode(tenant, {
            path: pathsOf(tenant).page(slug),
            name: page.meta?.title || page.title,
            description: page.meta?.description,
          }),
          ...(faqPageNode(layout) ? [faqPageNode(layout)!] : []),
        ]}
      />
    </SiteChrome>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { tenant: tenantSlug, slug: segments } = await paramsPromise
  const tenant = await requireTenant(tenantSlug)
  const slug = toPageSlug(segments)
  const page = await queryPageBySlug({ tenant: tenant.slug, slug })

  return generateMeta({ doc: page, tenant, path: pathsOf(tenant).page(slug) })
}

const queryPageBySlug = cache(async ({ tenant, slug }: { tenant: string; slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  return findOne('pages', {
    tenant,
    draft,
    tags: [`pages_${slug}`],
    where: {
      slug: {
        equals: slug,
      },
    },
  })
})
