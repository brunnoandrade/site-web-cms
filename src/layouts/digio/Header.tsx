import { draftMode } from 'next/headers'
import React from 'react'

import { findOne } from '@/lib/cms'
import { getCMSPublicURL } from '@/utilities/getURL'

import { HeaderClient } from './Header.client'
import { HeaderPreview } from './Preview'

export async function Header({ tenant }: { tenant: string }) {
  const { isEnabled: draft } = await draftMode()
  const data = await findOne('header', { tenant, depth: 1, draft })

  if (draft && data) return <HeaderPreview cmsURL={getCMSPublicURL()} initialData={data} />

  return <HeaderClient data={data ?? {}} />
}
