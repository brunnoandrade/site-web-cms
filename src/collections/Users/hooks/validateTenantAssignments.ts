import type { Access, CollectionBeforeValidateHook } from 'payload'
import { APIError, Forbidden } from 'payload'

import type { User } from '@/payload-types'

import {
  CONTENT_ROLES,
  getTenantIDsWithRoles,
  isRoot,
  USER_MANAGER_ROLES,
} from '../../../access/roles'

type TenantRow = NonNullable<User['tenants']>[number]

const tenantKey = (row: TenantRow): string =>
  String(typeof row.tenant === 'object' && row.tenant ? row.tenant.id : row.tenant)

const rowSignature = (row: TenantRow): string =>
  `${tenantKey(row)}:${[...(row.roles ?? [])].sort().join(',')}`

/**
 * Segregation of duties: `ga` (Gestão de Acessos) grants and revokes access, so it can never be
 * combined, on the same property, with a role that edits content or administers the property.
 */
const hasGaConflict = (row: TenantRow): boolean => {
  const roles = row.roles ?? []
  return (
    roles.includes('ga') &&
    roles.some((role) => (CONTENT_ROLES as readonly string[]).includes(role))
  )
}

/**
 * Prevents privilege escalation through the tenants array. A user who is not root can only add,
 * remove or change rows of tenants they manage (admin or GA) on ANOTHER user's account. On their
 * own account only an admin of that tenant can change the row, so nobody grants themselves a role
 * (a GA never grants themselves access). Granting or removing `ga` is up to the tenant admin
 * (or root): a GA does not create other GAs.
 */
export const validateTenantAssignments: CollectionBeforeValidateHook<User> = ({
  data,
  originalDoc,
  req,
}) => {
  const actor = req.user as User | null | undefined

  // Local API calls without a user (seed, scripts, SSO provisioning) are trusted.
  if (!actor || !data?.tenants) return data

  if ((data.tenants ?? []).some(hasGaConflict)) {
    throw new APIError(
      'O papel ga (Gestão de Acessos) não pode ser combinado com admin, editor ou seo na mesma propriedade.',
      400,
      undefined,
      true,
    )
  }

  if (isRoot(actor)) return data

  const isSelf = originalDoc ? String(originalDoc.id) === String(actor.id) : false
  const adminTenants = new Set(getTenantIDsWithRoles(actor, ['admin']).map(String))
  const managedTenants = isSelf
    ? adminTenants
    : new Set(getTenantIDsWithRoles(actor, USER_MANAGER_ROLES).map(String))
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

  const hasGa = (row: TenantRow | undefined) => Boolean(row?.roles?.includes('ga'))

  for (const key of changedTenants) {
    if (!managedTenants.has(key)) throw new Forbidden(req.t)
    if (hasGa(before.get(key)) !== hasGa(after.get(key)) && !adminTenants.has(key)) {
      throw new Forbidden(req.t)
    }
  }

  return data
}

/**
 * A tenant admin or GA may only manage another user's account when that user has no platform role
 * and belongs exclusively to tenants they manage. Otherwise a manager of tenant A could
 * act on an account that also has access to tenant B.
 */
const isManageableBy = (actor: User, target: Pick<User, 'roles' | 'tenants'>): boolean => {
  const adminTenants = new Set(getTenantIDsWithRoles(actor, USER_MANAGER_ROLES).map(String))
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
 * Who can clear the lock of too many failed logins: root users any account, tenant admins and GA
 * the accounts they manage, nobody else (Payload's default allows any authenticated user).
 * Returns a filter, not a boolean per request, so it holds on every API.
 */
export const unlockAccess: Access = async ({ req }) => {
  const actor = req.user as User | null | undefined
  if (!actor) return false
  if (isRoot(actor)) return true

  const adminTenants = getTenantIDsWithRoles(actor, USER_MANAGER_ROLES)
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
