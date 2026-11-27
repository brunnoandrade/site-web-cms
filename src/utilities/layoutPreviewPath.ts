import type { PayloadRequest } from 'payload'

import { createPreviewToken } from '@/routes/previewToken'
import { withStyle } from '@/routes'

import { tenantUrlStyle } from './routablePath'
import { getTenantSiteURL } from './tenantSite'

export type LayoutPart = 'header' | 'footer'

/**
 * Preview address of the header or footer: a screen of the property's website with only that part
 * (app/(frontend)/[tenant]/preview-layout), opened through the same signed route as the pages.
 */
export const layoutPreviewPath = async (part: LayoutPart, tenant: unknown, req: PayloadRequest) => {
  const secret = process.env.PREVIEW_SECRET
  if (!secret) return null

  const path = withStyle(`/preview-layout/${part}/`, await tenantUrlStyle(req, tenant))
  const siteURL = await getTenantSiteURL(req, tenant as Parameters<typeof getTenantSiteURL>[1])
  const params = new URLSearchParams({
    path,
    previewToken: createPreviewToken(secret, { host: new URL(siteURL).host, path }),
  })

  return `${siteURL}/next/preview/?${params.toString()}`
}
