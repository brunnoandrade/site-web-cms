import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { onRequestError } from './instrumentation'

const request = { path: '/blog/?code=SECRET&utm_source=x', method: 'GET', headers: {} }
const context = {
  routerKind: 'App Router',
  routePath: '/[tenant]/blog',
  routeType: 'render',
  renderSource: 'react-server-components',
  revalidateReason: undefined,
} as never

describe('onRequestError', () => {
  beforeEach(() => vi.stubEnv('LOG_FORMAT', 'json'))
  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
  })

  it('logs the failure with origin, route and digest, and never the query string', async () => {
    const out = vi.spyOn(process.stderr, 'write').mockImplementation(() => true)
    const pg = Object.assign(new Error('connect ECONNREFUSED 10.0.0.5:5432'), {
      code: 'ECONNREFUSED',
    })
    const err = Object.assign(new Error('Failed query', { cause: pg }), { digest: '123' })

    await onRequestError(err, request as never, context)

    const text = String(out.mock.calls[0][0])
    const line = JSON.parse(text)
    expect(line).toMatchObject({
      level: 'error',
      source: 'database',
      method: 'GET',
      path: '/blog/',
      routePath: '/[tenant]/blog',
      digest: '123',
    })
    expect(text).not.toContain('SECRET')
  })
})
