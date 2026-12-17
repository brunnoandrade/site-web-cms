import { NextRequest } from 'next/server'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('./lib/tenantResolver', () => ({
  resolveTenant: vi.fn(async () => ({
    slug: 'digio',
    style: { trailingSlash: true, blogUrlStyle: 'nested' },
  })),
}))

import { proxy } from './proxy'

const request = (path: string) =>
  new NextRequest(`https://www.digio.test${path}`, { headers: { host: 'www.digio.test' } })

describe('proxy: frame-ancestors', () => {
  afterEach(() => vi.unstubAllEnvs())

  it('reads SERVER_URL and ADMIN_HOST at request time', async () => {
    vi.stubEnv('SERVER_URL', 'https://cms.hml.test')
    vi.stubEnv('ADMIN_HOST', '')
    const res = await proxy(request('/sobre/'))
    expect(res.headers.get('content-security-policy')).toBe(
      "frame-ancestors 'self' https://cms.hml.test; object-src 'none'; base-uri 'self'",
    )

    vi.stubEnv('SERVER_URL', 'https://cms.prd.test')
    const res2 = await proxy(request('/sobre/'))
    expect(res2.headers.get('content-security-policy')).toBe(
      "frame-ancestors 'self' https://cms.prd.test; object-src 'none'; base-uri 'self'",
    )
  })
})

describe('proxy: /api', () => {
  afterEach(() => vi.unstubAllEnvs())

  const status = async (host: string, path: string) =>
    (await proxy(new NextRequest(`http://${host}${path}`, { headers: { host } }))).status

  it('blocks the API and the webhook on the public and admin hosts', async () => {
    vi.stubEnv('ADMIN_HOST', 'admin.digio.test')
    vi.stubEnv('WEB_INTERNAL_URL', 'http://site-web:3000')

    for (const path of ['/api/pages', '/api/graphql', '/api/revalidate/'])
      expect(await status('www.digio.test', path)).toBe(404)
    expect(await status('admin.digio.test', '/api/revalidate/')).toBe(404)
    expect(await status('admin.digio.test', '/api/pages')).toBe(200)
    expect(await status('site-web:3000', '/api/revalidate/')).toBe(200)
    expect(await status('www.digio.test', '/api/health')).toBe(200)
  })

  it('does not restrict anything without ADMIN_HOST', async () => {
    vi.stubEnv('ADMIN_HOST', '')
    expect(await status('localhost:3000', '/api/revalidate/')).toBe(200)
  })
})

describe('proxy: APP_ROLE=web', () => {
  afterEach(() => vi.unstubAllEnvs())

  const status = async (host: string, path: string, headers: Record<string, string> = {}) =>
    (await proxy(new NextRequest(`http://${host}${path}`, { headers: { host, ...headers } })))
      .status

  const stubWeb = () => {
    vi.stubEnv('APP_ROLE', 'web')
    vi.stubEnv('ADMIN_HOST', 'admin.digio.test')
    vi.stubEnv('WEB_INTERNAL_URL', 'http://site-web:3000')
  }

  it('never serves the CMS, even to the admin host or a forged header', async () => {
    stubWeb()
    const forged = { 'x-forwarded-host': 'admin.digio.test' }

    for (const path of ['/admin', '/auth/sso/login', '/api/pages', '/api/graphql']) {
      expect(await status('admin.digio.test', path)).toBe(404)
      expect(await status('www.digio.test', path, forged)).toBe(404)
    }
    expect(await status('www.digio.test', '/sobre/', { 'next-action': 'abc' })).toBe(404)
  })

  it('keeps the site, the public routes and the internal webhook', async () => {
    stubWeb()
    expect(await status('www.digio.test', '/sobre/')).toBe(200)
    expect(await status('www.digio.test', '/api/health')).toBe(200)
    expect(await status('site-web:3000', '/api/revalidate/')).toBe(200)
    expect(await status('www.digio.test', '/api/revalidate/')).toBe(404)
  })

  it('restricts the API even without ADMIN_HOST', async () => {
    vi.stubEnv('APP_ROLE', 'web')
    vi.stubEnv('ADMIN_HOST', '')
    vi.stubEnv('WEB_INTERNAL_URL', '')
    expect(await status('localhost:3000', '/api/pages')).toBe(404)
    expect(await status('localhost:3000', '/api/revalidate/')).toBe(404)
  })
})
