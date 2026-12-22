import 'server-only'

import config from '@payload-config'
import { draftMode, headers } from 'next/headers'
import { getPayload } from 'payload'

import { getTenantIDsWithRoles, isRoot, TENANT_ROLES } from '@/access/roles'
import type { User } from '@/payload-types'

/**
 * Who may open the catalog of a property: a signed-in admin user of that property (or root), which
 * is how the admin's frame arrives, or a draft-mode session (the thumbnails script).
 */
export const canOpenDesignSystem = async (tenantID: number | string): Promise<boolean> => {
  if ((await draftMode()).isEnabled) return true

  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  if (!user || user.collection !== 'users') return false

  const member = user as User
  // The property can turn the design system off (Aparência tab).
  const { docs } = await payload.find({
    collection: 'tenants',
    where: { id: { equals: tenantID } },
    depth: 0,
    limit: 1,
    overrideAccess: true,
    select: { showDesignSystem: true },
  })
  if (docs[0]?.showDesignSystem === false) return false

  return (
    isRoot(member) ||
    getTenantIDsWithRoles(member, TENANT_ROLES).map(String).includes(String(tenantID))
  )
}
