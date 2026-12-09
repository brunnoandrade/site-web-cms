import { describe, expect, it } from 'vitest'

import { isLocalDatabase } from './localDatabase'

describe('isLocalDatabase', () => {
  it.each([
    'postgres://127.0.0.1:5432/digio',
    'postgres://localhost:5433/digio',
    'postgres://[::1]:5432/digio',
    'postgres://postgres:5432/digio',
  ])('local: %s', (url) => {
    expect(isLocalDatabase(url)).toBe(true)
  })

  it.each([
    'postgres://digio-hml.abc123.us-east-1.rds.amazonaws.com:5432/digio',
    'postgres://10.0.4.12:5432/digio',
    'postgres://localhost.attacker.com:5432/digio',
    'not a url',
    '',
    undefined,
  ])('not local: %s', (url) => {
    expect(isLocalDatabase(url)).toBe(false)
  })
})
