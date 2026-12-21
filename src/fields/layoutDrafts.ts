import type { CollectionConfig } from 'payload'

import { publishedOrTenantMember, tenantRolesForVersions } from '../access/roles'
import { layoutPreviewPath, type LayoutPart } from '../utilities/layoutPreviewPath'

/**
 * Drafts, versions, scheduled publishing and live preview of the documents shown around every page
 * (header and footer).
 */
export const layoutVersions: CollectionConfig['versions'] = {
  drafts: {
    // Short interval: the preview follows the form.
    autosave: { interval: 100 },
    schedulePublish: true,
  },
  maxPerDoc: 50,
}

/** The public reads only the published document; the property's team and the preview see drafts. */
export const layoutReadAccess = {
  read: publishedOrTenantMember,
  readVersions: tenantRolesForVersions(['admin', 'editor', 'seo', 'ga']),
}

export const layoutPreview = (part: LayoutPart): NonNullable<CollectionConfig['admin']> => ({
  components: {
    edit: {
      beforeDocumentControls: ['@/components/LivePreviewRevertSync#LivePreviewRevertSync'],
    },
  },
  livePreview: { url: ({ data, req }) => layoutPreviewPath(part, data?.tenant, req) },
  preview: (data, { req }) => layoutPreviewPath(part, data?.tenant, req),
})
