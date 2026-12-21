import { describe, expect, it, vi } from 'vitest'

import { unlockAccess } from './validateTenantAssignments'

const member = (id: number, tenants: number[], roles: string[] = [], tenantRoles = ['editor']) => ({
  id,
  roles,
  tenants: tenants.map((tenant) => ({ tenant, roles: tenantRoles })),
})

const run = (user: unknown, docs: unknown[] = []) =>
  unlockAccess({ req: { user, payload: { find: vi.fn().mockResolvedValue({ docs }) } } } as never)

const admin = member(1, [10], [], ['admin'])

describe('unlockAccess', () => {
  it('lets root unlock any account', async () => {
    expect(await run(member(1, [], ['root']))).toBe(true)
  })

  it('denies anonymous, editors and the preview account', async () => {
    expect(await run(null)).toBe(false)
    expect(await run(member(2, [10]))).toBe(false)
    expect(await run(member(3, [], ['preview']))).toBe(false)
  })

  it('lets GA (Gestão de Acessos) unlock the accounts of their tenants only', async () => {
    const ga = member(1, [10], [], ['ga'])
    const docs = [member(4, [10]), member(5, [10, 20])]

    expect(await run(ga, docs)).toEqual({ id: { in: [4] } })
  })

  it('limits a tenant admin to the accounts they manage', async () => {
    const docs = [member(4, [10]), member(5, [10, 20]), member(6, [10], ['root'])]

    expect(await run(admin, docs)).toEqual({ id: { in: [4] } })
    expect(await run(admin, docs.slice(1))).toBe(false)
  })
})
