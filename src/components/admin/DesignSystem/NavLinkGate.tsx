import type { ServerProps } from 'payload'

import { cookies } from 'next/headers'
import React from 'react'

import { getTenantIDsWithRoles, isRoot, TENANT_ROLES } from '@/access/roles'

import { DesignSystemNavLink } from './NavLink'

/**
 * Shows the "Design System" navigation item only when the selected property (or, with none
 * selected, at least one property of the user) has it turned on (Aparência tab of the property).
 */
export const DesignSystemNavLinkGate = async ({ payload, user }: ServerProps) => {
  if (!user || user.collection !== 'users') return null

  const allowed = isRoot(user as never)
    ? null
    : getTenantIDsWithRoles(user as never, TENANT_ROLES).map(String)

  // The property chosen in the selector of the admin (cookie of the multi-tenant plugin), if any.
  const selected = (await cookies()).get('payload-tenant')?.value

  const { docs } = await payload.find({
    collection: 'tenants',
    where: { showDesignSystem: { not_equals: false } },
    depth: 0,
    limit: 100,
    pagination: false,
    overrideAccess: true,
    select: { showDesignSystem: true },
  })
  const any = docs.some(
    (tenant) =>
      (!selected || String(tenant.id) === selected) &&
      (!allowed || allowed.includes(String(tenant.id))),
  )

  return any ? <DesignSystemNavLink /> : null
}
