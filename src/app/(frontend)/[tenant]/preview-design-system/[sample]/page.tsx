import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import React from 'react'

import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { StayOnSample } from '@/components/DesignSystem/StayOnSample'
import { RenderHero } from '@/heros/RenderHero'
import { getLayout } from '@/layouts'
import { anyBlockContent, ownContent } from '@/lib/designSystem/examples'
import { getHeroGlow } from '@/lib/heroGlow'
import { requireTenant } from '@/lib/tenant'

import { examplePages, publishedPages } from '../exampleSource'

type Args = { params: Promise<{ tenant: string; sample: string }> }

export const metadata: Metadata = {
  title: 'Design System',
  robots: { index: false, follow: false },
}

/** One example of the catalog alone, with the whole screen. Exists only in draft mode. */
export default async function Page({ params }: Args) {
  const { isEnabled: draft } = await draftMode()
  if (!draft) notFound()

  const { tenant: tenantSlug, sample } = await params
  const tenant = await requireTenant(tenantSlug)

  if (sample === 'header' || sample === 'header-hero' || sample === 'footer') {
    const { Header, Footer } = getLayout(tenant.layout)
    // The header takes its dark look from `data-header-hero`; the room below is for its menus.
    const overHero = sample === 'header-hero'
    return (
      <Sample>
        <main id="conteudo">
          {sample === 'footer' ? (
            <Footer tenant={tenant.slug} />
          ) : (
            <div
              className={overHero ? 'relative min-h-screen bg-navy-900' : 'relative min-h-screen'}
              data-header-hero={overHero ? '' : undefined}
            >
              <Header tenant={tenant.slug} />
            </div>
          )}
        </main>
      </Sample>
    )
  }

  // "block-<type>" and "style-..." look at every page: they are the pictures of the admin.
  const forAdmin = /^(block|style)-/.test(sample)
  const pages = forAdmin ? await publishedPages(tenant.slug) : await examplePages(tenant)
  const content = forAdmin ? anyBlockContent(pages, sample) : ownContent(pages, sample)
  if (!content) notFound()
  const home = pages.find((page) => page.slug === 'home')

  // Room for what sits over the section above it: the header on heros, the shortcut bar on the hero.
  const offset =
    content.kind === 'hero' || content.block.blockType === 'quickLinks' ? 'pt-24' : undefined

  return (
    <Sample>
      <main className={offset} id="conteudo">
        {content.kind === 'hero' ? (
          <RenderHero {...content.hero} />
        ) : (
          <RenderBlocks
            archive={ArchiveBlock}
            blocks={[content.block]}
            glow={home ? await getHeroGlow(home.hero) : undefined}
            tenant={tenant.slug}
          />
        )}
      </main>
    </Sample>
  )
}

const Sample: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <StayOnSample>
    {/* The site's admin bar does not belong to the sample. */}
    <style>{'.admin-bar { display: none !important; }'}</style>
    {children}
  </StayOnSample>
)
