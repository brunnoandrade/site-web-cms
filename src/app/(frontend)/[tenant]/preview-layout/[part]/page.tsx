import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import React from 'react'

import { LayoutPreviewStage } from '@/components/LayoutPreviewStage'
import { getLayout } from '@/layouts'
import { requireTenant } from '@/lib/tenant'

type Args = { params: Promise<{ tenant: string; part: string }> }

export const metadata: Metadata = { robots: { index: false, follow: false } }

/** Header or footer alone, for the admin's live preview. Exists only in draft mode. */
export default async function Page({ params }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { tenant: tenantSlug, part } = await params
  if (!draft || (part !== 'header' && part !== 'footer')) notFound()

  const tenant = await requireTenant(tenantSlug)
  const { Header, Footer } = getLayout(tenant.layout)
  const Part = part === 'header' ? Header : Footer

  return (
    <main id="conteudo">
      <LayoutPreviewStage heroToggle={tenant.layout === 'digio'} part={part}>
        <Part tenant={tenant.slug} />
      </LayoutPreviewStage>
    </main>
  )
}
