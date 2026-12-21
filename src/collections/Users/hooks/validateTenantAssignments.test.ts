import { describe, expect, it } from 'vitest'

import { validateTenantAssignments } from './validateTenantAssignments'

type Row = { tenant: number; roles: string[] }
const user = (id: number, tenants: Row[], roles: string[] = []) => ({ id, roles, tenants })

const run = (actor: unknown, originalDoc: unknown, tenants: Row[]) =>
  validateTenantAssignments({
    data: { tenants },
    originalDoc,
    req: { user: actor, t: (key: string) => key },
    operation: 'update',
    collection: {},
    context: {},
  } as never)

const ga = user(1, [{ tenant: 10, roles: ['ga'] }])
const admin = user(2, [{ tenant: 10, roles: ['admin'] }])
const target = user(3, [{ tenant: 10, roles: ['editor'] }])

describe('validateTenantAssignments with the ga role', () => {
  it('lets GA change the roles of another user on their tenant', () => {
    expect(() => run(ga, target, [{ tenant: 10, roles: ['editor', 'seo'] }])).not.toThrow()
  })

  it('stops GA from changing roles on a tenant they do not manage', () => {
    expect(() =>
      run(ga, target, [
        { tenant: 10, roles: ['editor'] },
        { tenant: 20, roles: ['seo'] },
      ]),
    ).toThrow()
  })

  it('stops GA from granting themselves anything', () => {
    expect(() => run(ga, ga, [{ tenant: 10, roles: ['ga', 'editor'] }])).toThrow()
    expect(() =>
      run(ga, ga, [
        { tenant: 10, roles: ['ga'] },
        { tenant: 20, roles: ['admin'] },
      ]),
    ).toThrow()
  })

  it('stops GA from granting or removing ga on other accounts', () => {
    expect(() => run(ga, target, [{ tenant: 10, roles: ['ga'] }])).toThrow()
    const other = user(4, [{ tenant: 10, roles: ['ga'] }])
    expect(() => run(ga, other, [{ tenant: 10, roles: ['editor'] }])).toThrow()
  })

  it('lets a tenant admin grant ga', () => {
    expect(() => run(admin, target, [{ tenant: 10, roles: ['ga'] }])).not.toThrow()
  })

  it('refuses ga combined with admin, editor or seo, even for root', () => {
    const root = user(5, [], ['root'])
    expect(() => run(root, target, [{ tenant: 10, roles: ['ga', 'seo'] }])).toThrow()
    expect(() => run(admin, target, [{ tenant: 10, roles: ['ga', 'admin'] }])).toThrow()
  })

  it('trusts calls without a user (seed, scripts, SSO provisioning)', () => {
    expect(() => run(null, undefined, [{ tenant: 10, roles: ['ga', 'editor'] }])).not.toThrow()
  })
})
