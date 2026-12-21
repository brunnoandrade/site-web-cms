import { CONTENT_ROLES, TENANT_ROLES, type TenantRole } from '../access/roles'

/**
 * Maps the identity provider's claims to CMS access. The IdP is the source of truth for SSO
 * users: roles and tenants are recalculated on every SSO login.
 *
 * - `roles` (realm roles) containing `rootRole` -> root (every tenant);
 * - `groups` like `/tenants/<tenant-slug>/<admin|editor|seo|ga>` -> role on that tenant.
 * - `ga` combined with admin, editor or seo on the same tenant is a segregation-of-duties conflict:
 *   that tenant gets no access at all.
 */

export type SsoClaims = {
  sub: string
  email?: unknown
  email_verified?: unknown
  name?: unknown
  groups?: unknown
  roles?: unknown
}

export type SsoAccess = {
  root: boolean
  /** Tenant slug -> roles. Only tenants that exist in the CMS are kept. */
  tenants: Map<string, TenantRole[]>
}

const GROUP_PATTERN = /^\/tenants\/([a-z0-9]+(?:-[a-z0-9]+)*)\/([a-z-]+)$/

const strings = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []

export const mapClaimsToAccess = (
  claims: SsoClaims,
  { rootRole, knownTenantSlugs }: { rootRole: string; knownTenantSlugs: Set<string> },
): SsoAccess => {
  const tenants = new Map<string, TenantRole[]>()

  for (const group of strings(claims.groups)) {
    const match = GROUP_PATTERN.exec(group)
    if (!match) continue

    const [, slug, role] = match as unknown as [string, string, string]
    if (!knownTenantSlugs.has(slug) || !TENANT_ROLES.includes(role as TenantRole)) continue

    const roles = tenants.get(slug) ?? []
    if (!roles.includes(role as TenantRole)) roles.push(role as TenantRole)
    tenants.set(slug, roles)
  }

  for (const [slug, roles] of tenants) {
    if (
      roles.includes('ga') &&
      roles.some((role) => (CONTENT_ROLES as readonly string[]).includes(role))
    ) {
      tenants.delete(slug)
    }
  }

  return {
    root: strings(claims.roles).includes(rootRole),
    tenants,
  }
}

export const hasAnyAccess = (access: SsoAccess) => access.root || access.tenants.size > 0
