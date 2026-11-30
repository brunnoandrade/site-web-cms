import type { PayloadRequest } from 'payload'

import { withStyle } from '@/routes'
import { createPreviewToken } from '@/routes/previewToken'

import { tenantUrlStyle } from './routablePath'
import { getTenantSiteURL } from './tenantSite'

/**
 * Address of the design system catalog of a property (app/(frontend)/[tenant]/preview-design-system),
 * opened on the property's website through the same signed route as the previews.
 */
export const designSystemPreviewPath = async (tenant: number | string, req: PayloadRequest) => {
  const secret = process.env.PREVIEW_SECRET
  if (!secret) return null

  const path = withStyle('/preview-design-system/', await tenantUrlStyle(req, tenant))
  const siteURL = await getTenantSiteURL(req, tenant)
  const params = new URLSearchParams({
    path,
    previewToken: createPreviewToken(secret, { host: new URL(siteURL).host, path }),
  })

  return `${siteURL}/next/preview/?${params.toString()}`
}
