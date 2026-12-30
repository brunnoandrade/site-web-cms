import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { DesignSystem } from '@/components/DesignSystem'
import { canOpenDesignSystem } from '@/lib/designSystem/access'
import { exampleGroups, usedIcons } from '@/lib/designSystem/examples'
import { findOne } from '@/lib/cms'
import { thumbnailsOf } from '@/lib/designSystem/thumbnails'
import { requireTenant } from '@/lib/tenant'

import { examplePages, helpExamples } from './exampleSource'

// The access check reads the admin session (`headers()`), which the ISR of `[tenant]` does not
// allow: without this, production answers 500 (DYNAMIC_SERVER_USAGE).
export const dynamic = 'force-dynamic'

type Args = { params: Promise<{ tenant: string }> }

export const metadata: Metadata = {
  title: 'Design System',
  robots: { index: false, follow: false },
}

/** Design system of the property, for the admin screen. Only for the property's admin users. */
export default async function Page({ params }: Args) {
  const tenant = await requireTenant((await params).tenant)
  if (!(await canOpenDesignSystem(tenant.id))) notFound()

  const [pages, header, help] = await Promise.all([
    examplePages(tenant),
    findOne('header', { tenant: tenant.slug, depth: 0, draft: false }),
    helpExamples(tenant),
  ])

  return (
    <DesignSystem
      examples={exampleGroups({ pages, layout: tenant.layout, help: help?.help })}
      icons={usedIcons(pages, header, help?.topics)}
      name={tenant.name}
      pictures={thumbnailsOf(tenant.slug)}
      preset={tenant.themePreset}
    />
  )
}
