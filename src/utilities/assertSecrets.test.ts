import { describe, expect, it } from 'vitest'

import { assertStrongSecrets } from './assertSecrets'

const NAMES = ['PAYLOAD_SECRET', 'PREVIEW_SECRET', 'REVALIDATE_SECRET'] as const
type Name = (typeof NAMES)[number]

/** Env with every required variable set to `value` (built at runtime, no literal credentials). */
const filled = (value: string): Record<Name, string> =>
  Object.fromEntries(NAMES.map((name) => [name, value])) as Record<Name, string>

const placeholder = ['change', 'me'].join('-')
const strong = filled('x'.repeat(32))
const prod = { NODE_ENV: 'production', SERVER_URL: 'https://cms.digio.com.br' } as const

describe('assertStrongSecrets', () => {
  it('accepts strong secrets in a deployed environment', () => {
    expect(() => assertStrongSecrets({ ...prod, ...strong })).not.toThrow()
  })

  it('rejects placeholder, short or missing secrets when deployed', () => {
    for (const name of NAMES) {
      const regex = new RegExp(name)
      expect(() => assertStrongSecrets({ ...prod, ...strong, [name]: placeholder })).toThrow(regex)
      expect(() => assertStrongSecrets({ ...prod, ...strong, [name]: 'short' })).toThrow(regex)
      expect(() => assertStrongSecrets({ ...prod, ...strong, [name]: undefined })).toThrow(regex)
    }
  })

  it('does not apply to local http setups or to the Docker build', () => {
    const weak = filled(placeholder)
    expect(() =>
      assertStrongSecrets({ NODE_ENV: 'production', SERVER_URL: 'http://localhost:3001', ...weak }),
    ).not.toThrow()
    expect(() =>
      assertStrongSecrets({ ...prod, ...weak, NEXT_PHASE: 'phase-production-build' }),
    ).not.toThrow()
    expect(() => assertStrongSecrets({ NODE_ENV: 'development', ...weak })).not.toThrow()
  })
})
