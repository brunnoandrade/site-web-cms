import { draftMode } from 'next/headers'
import React from 'react'

import { findOne } from '@/lib/cms'
import { getCMSPublicURL } from '@/utilities/getURL'

import { FooterView } from './FooterView'
import { FooterPreview } from './Preview'

export async function Footer({ tenant }: { tenant: string }) {
  const { isEnabled: draft } = await draftMode()
  const data = await findOne('footer', { tenant, depth: 1, draft })

  if (draft && data) return <FooterPreview cmsURL={getCMSPublicURL()} initialData={data} />

  return <FooterView data={data ?? {}} />
}
