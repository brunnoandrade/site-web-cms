import { describe, expect, it } from 'vitest'

import { isLocalDatabase } from './localDatabase'

describe('isLocalDatabase', () => {
  it.each([
    'postgres://digio:x@127.0.0.1:5432/digio',
    'postgres://digio:x@localhost:5433/digio',
    'postgres://digio:x@[::1]:5432/digio',
    'postgres://digio:x@postgres:5432/digio',
  ])('local: %s', (url) => {
    expect(isLocalDatabase(url)).toBe(true)
  })

  it.each([
    'postgres://digio:x@digio-hml.abc123.us-east-1.rds.amazonaws.com:5432/digio',
    'postgres://digio:x@10.0.4.12:5432/digio',
    'postgres://digio:x@localhost.attacker.com:5432/digio',
    'not a url',
    '',
    undefined,
  ])('not local: %s', (url) => {
    expect(isLocalDatabase(url)).toBe(false)
  })
})
