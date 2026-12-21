import { describe, expect, it } from 'vitest'

import { hasAnyAccess, mapClaimsToAccess } from './claims'

const known = new Set(['digio', 'uber-conta'])
const map = (claims: Record<string, unknown>) =>
  mapClaimsToAccess({ sub: 'x', ...claims }, { rootRole: 'cms-root', knownTenantSlugs: known })

describe('mapClaimsToAccess', () => {
  it('maps tenant groups to per-tenant roles', () => {
    const access = map({
      groups: ['/tenants/digio/editor', '/tenants/digio/seo', '/tenants/uber-conta/admin'],
    })
    expect(Object.fromEntries(access.tenants)).toEqual({
      digio: ['editor', 'seo'],
      'uber-conta': ['admin'],
    })
    expect(access.root).toBe(false)
  })

  it('maps the configured realm role to root', () => {
    expect(map({ roles: ['offline_access', 'cms-root'] }).root).toBe(true)
  })

  it('ignores unknown tenants, unknown roles and malformed groups', () => {
    const access = map({
      groups: [
        '/tenants/outra-propriedade/admin',
        '/tenants/digio/root',
        '/tenants/digio',
        'tenants/digio/editor',
        '/tenants/digio/editor/extra',
        '/tenants/DIGIO/editor',
        42,
      ],
      roles: 'cms-root',
    })
    expect(access.tenants.size).toBe(0)
    expect(access.root).toBe(false)
    expect(hasAnyAccess(access)).toBe(false)
  })

  it('does not duplicate roles', () => {
    expect(
      map({ groups: ['/tenants/digio/editor', '/tenants/digio/editor'] }).tenants.get('digio'),
    ).toEqual(['editor'])
  })

  it('maps the ga group (Gestão de Acessos) on its own', () => {
    expect(Object.fromEntries(map({ groups: ['/tenants/digio/ga'] }).tenants)).toEqual({
      digio: ['ga'],
    })
  })

  it('gives no access on a tenant where ga is combined with a content role', () => {
    const access = map({
      groups: ['/tenants/digio/ga', '/tenants/digio/editor', '/tenants/uber-conta/ga'],
    })
    expect(Object.fromEntries(access.tenants)).toEqual({ 'uber-conta': ['ga'] })
  })
})
