import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import React from 'react'

import { DesignSystem } from '@/components/DesignSystem'
import { exampleGroups, usedIcons } from '@/lib/designSystem/examples'
import { findOne } from '@/lib/cms'
import { thumbnailsOf } from '@/lib/designSystem/thumbnails'
import { requireTenant } from '@/lib/tenant'

import { examplePages, helpExamples } from './exampleSource'

type Args = { params: Promise<{ tenant: string }> }

export const metadata: Metadata = {
  title: 'Design System',
  robots: { index: false, follow: false },
}

/** Design system of the property, for the admin screen. Exists only in draft mode. */
export default async function Page({ params }: Args) {
  const { isEnabled: draft } = await draftMode()
  if (!draft) notFound()

  const tenant = await requireTenant((await params).tenant)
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
