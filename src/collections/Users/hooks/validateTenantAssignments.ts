import type { Access, CollectionBeforeValidateHook } from 'payload'
import { Forbidden } from 'payload'

import type { User } from '@/payload-types'

import { getTenantIDsWithRoles, isRoot } from '../../../access/roles'

type TenantRow = NonNullable<User['tenants']>[number]

const tenantKey = (row: TenantRow): string =>
  String(typeof row.tenant === 'object' && row.tenant ? row.tenant.id : row.tenant)

const rowSignature = (row: TenantRow): string =>
  `${tenantKey(row)}:${[...(row.roles ?? [])].sort().join(',')}`

/**
 * Prevents privilege escalation through the tenants array: a user who is not root
 * can only add, remove or change rows of tenants where they are an admin. This also stops
 * users from granting themselves roles when editing their own account.
 */
export const validateTenantAssignments: CollectionBeforeValidateHook<User> = ({
  data,
  originalDoc,
  req,
}) => {
  const actor = req.user as User | null | undefined

  // Local API calls without a user (seed, scripts, SSO provisioning) are trusted.
  if (!actor || isRoot(actor) || !data?.tenants) return data

  const adminTenants = new Set(getTenantIDsWithRoles(actor, ['admin']).map(String))
  const before = new Map((originalDoc?.tenants ?? []).map((row) => [tenantKey(row), row]))
  const after = new Map((data.tenants ?? []).map((row) => [tenantKey(row), row]))

  const changedTenants = new Set<string>()
  for (const [key, row] of after) {
    const previous = before.get(key)
    if (!previous || rowSignature(previous) !== rowSignature(row)) changedTenants.add(key)
  }
  for (const key of before.keys()) {
    if (!after.has(key)) changedTenants.add(key)
  }

  for (const key of changedTenants) {
    if (!adminTenants.has(key)) {
      throw new Forbidden(req.t)
    }
  }

  return data
}

/**
 * A tenant admin may only manage another user's account when that user has no platform role
 * and belongs exclusively to tenants the admin manages. Otherwise an admin of tenant A could
 * act on an account that also has access to tenant B.
 */
const isManageableBy = (actor: User, target: Pick<User, 'roles' | 'tenants'>): boolean => {
  const adminTenants = new Set(getTenantIDsWithRoles(actor, ['admin']).map(String))
  const targetTenants = (target.tenants ?? []).map(tenantKey)

  return (
    (target.roles ?? []).length === 0 &&
    targetTenants.length > 0 &&
    targetTenants.every((key) => adminTenants.has(key))
  )
}

/** Applies the rule above to changes of another account (email, password, name, roles). */
export const guardOtherUserUpdates: CollectionBeforeValidateHook<User> = ({
  operation,
  originalDoc,
  req,
}) => {
  const actor = req.user as User | null | undefined

  if (operation !== 'update' || !actor || isRoot(actor) || !originalDoc) return
  if (String(originalDoc.id) === String(actor.id)) return

  if (!isManageableBy(actor, originalDoc)) throw new Forbidden(req.t)
}

/**
 * Who can clear the lock of too many failed logins: root users any account, tenant admins the
 * accounts they manage, nobody else (Payload's default allows any authenticated user).
 * Returns a filter, not a boolean per request, so it holds on every API.
 */
export const unlockAccess: Access = async ({ req }) => {
  const actor = req.user as User | null | undefined
  if (!actor) return false
  if (isRoot(actor)) return true

  const adminTenants = getTenantIDsWithRoles(actor, ['admin'])
  if (adminTenants.length === 0) return false

  const { docs } = await req.payload.find({
    collection: 'users',
    where: { 'tenants.tenant': { in: adminTenants } },
    depth: 0,
    pagination: false,
    overrideAccess: true,
    req,
  })
  const ids = docs.filter((user) => isManageableBy(actor, user)).map((user) => user.id)

  return ids.length > 0 ? { id: { in: ids } } : false
}
