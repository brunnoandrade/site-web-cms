import { hasFlatHelp } from '@/lib/helpStyle'
import type { Metadata } from 'next'
import { helpIndexPath } from '@/routes'
import React from 'react'

import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { HelpHero, ThemeCards } from '@/components/HelpCenter'
import { CategoryCards } from '@/components/UberHelp'
import { JsonLd } from '@/components/JsonLd'
import { RenderHero } from '@/heros/RenderHero'
import { breadcrumbNode, webPageNode } from '@/lib/jsonld'
import { find } from '@/lib/cms'
import { requireTenant } from '@/lib/tenant'
import { texts } from '@/lib/texts'
import { buildMetadata } from '@/utilities/seo'
import { getHelpCategories, getHelpPage, helpIndexHref } from '@/lib/uber-help'

type Args = { params: Promise<{ tenant: string }> }

// Rendered on the first request and cached per tenant (ISR), refreshed by the 'help' tag.
export default async function HelpCenter({ params }: Args) {
  const tenant = await requireTenant((await params).tenant)

  // Uber Conta: hero with search, category cards and the blocks of the CMS page.
  if (hasFlatHelp(tenant)) {
    const [page, categories] = await Promise.all([
      getHelpPage(tenant.slug),
      getHelpCategories(tenant.slug),
    ])
    return (
      <>
        {page && <RenderHero {...page.hero} />}
        <CategoryCards categories={categories} />
        {page && <RenderBlocks archive={ArchiveBlock} blocks={page.layout} tenant={tenant.slug} />}
        <JsonLd
          data={[
            breadcrumbNode(tenant, [
              { name: texts.crumbHome, path: '/' },
              { name: texts.crumbHelp, path: helpIndexHref },
            ]),
            webPageNode(tenant, {
              path: helpIndexHref,
              name: page?.meta?.title ?? texts.helpTitle,
              description: page?.meta?.description,
            }),
          ]}
        />
      </>
    )
  }

  const [categories, topics] = await Promise.all([
    find('help-categories', { tenant: tenant.slug, limit: 100, sort: 'order', tags: ['help'] }),
    find('help-topics', {
      tenant: tenant.slug,
      depth: 1,
      limit: 200,
      sort: 'order',
      tags: ['help'],
      // The questions are left out: only the cards of the themes are shown here.
      select: {
        title: true,
        slug: true,
        summary: true,
        category: true,
        iconType: true,
        icon: true,
        iconName: true,
      },
    }),
  ])

  const topicsOf = (categoryID: number) =>
    topics.docs.filter((topic) => {
      // A topic can lose its category (deleted category, old content): leave it out, never fail.
      const { category } = topic
      return (category && typeof category === 'object' ? category.id : category) === categoryID
    })

  return (
    <>
      <HelpHero />
      <ThemeCards
        groups={categories.docs
          .map(({ id, slug, title }) => ({ id, slug: slug!, title, topics: topicsOf(id) }))
          .filter((group) => group.topics.length > 0)}
      />
    </>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const tenant = await requireTenant((await params).tenant)
  const page = hasFlatHelp(tenant) ? await getHelpPage(tenant.slug) : null
  return buildMetadata({
    tenant,
    path: hasFlatHelp(tenant) ? helpIndexHref : helpIndexPath,
    title: page?.meta?.title ?? texts.helpTitle,
    description:
      page?.meta?.description ?? 'Tire suas dúvidas sobre cartão, conta, Pix e outros serviços.',
    keywords: page?.meta?.keywords,
    image: page?.meta?.image,
  })
}
