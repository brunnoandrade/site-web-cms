import { draftMode } from 'next/headers'
import React from 'react'

import { findOne } from '@/lib/cms'
import { requireTenant } from '@/lib/tenant'
import { getCMSPublicURL } from '@/utilities/getURL'

import { HeaderClient } from './Header.client'
import { HeaderPreview } from './Preview'

export async function Header({ tenant }: { tenant: string }) {
  const { isEnabled: draft } = await draftMode()
  const data = await findOne('header', { tenant, depth: 1, draft })
  const { name } = await requireTenant(tenant)

  if (draft && data)
    return <HeaderPreview cmsURL={getCMSPublicURL()} initialData={data} siteName={name} />

  return <HeaderClient data={data ?? {}} siteName={name} />
}
