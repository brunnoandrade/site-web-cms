import { NextResponse, type NextRequest } from 'next/server'

import { frameAncestors } from './lib/frameAncestors'
import { isAdminHost, isAdminHostAllowed, isPublicApiPath } from './lib/adminHost'
import { logger } from './lib/logger'
import { resolveTenant, type TenantInfo } from './lib/tenantResolver'
import { internalPath, policyRedirect } from './lib/urlPolicy'

/**
 * Admin defaults: Portuguese and light theme. Payload reads both from cookies and otherwise
 * follows the browser (Accept-Language, prefers-color-scheme). The cookies are only set when
 * missing, so a user who picks English or the dark theme in their account keeps that choice.
 */
const adminDefaults = {
  'payload-lng': 'pt',
  'payload-theme': 'light',
} as const

function adminResponse(request: NextRequest) {
  const missing = Object.entries(adminDefaults).filter(([name]) => !request.cookies.has(name))
  if (missing.length === 0) return NextResponse.next()

  // Also applies to this request, so the first render already uses the defaults.
  for (const [name, value] of missing) request.cookies.set(name, value)
  const response = NextResponse.next({ request: { headers: request.headers } })

  for (const [name, value] of missing) {
    response.cookies.set(name, value, { path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' })
  }
  return response
}

/** The admin and its SSO routes are not tenant pages: they are never rewritten to a tenant. */
const isAdminPath = (pathname: string) =>
  pathname === '/admin' || pathname.startsWith('/admin/') || pathname.startsWith('/auth/')

/**
 * Entry point of every page request:
 * 0. the CMS admin (/admin), the SSO routes (/auth) and Payload's REST API (/api, except the
 *    public routes) are not tenant pages. With ADMIN_HOST set they answer 404 on every other
 *    host; the admin gets its language and theme defaults;
 * 1. resolves the request host to a tenant;
 * 2. applies the property's URL policy (trailing slash form, flat blog URLs; see lib/urlPolicy.ts);
 * 3. rewrites to the internal `/<tenant>/...` routes (app/(frontend)/[tenant]).
 */
export async function proxy(request: NextRequest) {
  // Behind the CDN the original host may come in X-Forwarded-Host.
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host') ?? ''
  const adminHost = process.env.ADMIN_HOST

  // Payload's REST API is part of the CMS: only the admin host answers it (see isPublicApiPath).
  if (request.nextUrl.pathname.startsWith('/api/')) {
    return isPublicApiPath(request.nextUrl.pathname) || isAdminHostAllowed(host, adminHost)
      ? NextResponse.next()
      : new NextResponse('Não encontrado.', { status: 404 })
  }

  if (isAdminPath(request.nextUrl.pathname)) {
    if (!isAdminHostAllowed(host, adminHost))
      return new NextResponse('Não encontrado.', { status: 404 })
    return request.nextUrl.pathname.startsWith('/auth/')
      ? NextResponse.next()
      : adminResponse(request)
  }

  // The admin host has no site: its root goes to the admin.
  if (isAdminHost(host, adminHost) && request.nextUrl.pathname === '/') {
    return NextResponse.redirect(new URL('/admin', request.nextUrl.origin))
  }

  let tenantInfo: TenantInfo | null
  try {
    tenantInfo = await resolveTenant(host)
  } catch (err) {
    // Every page of the site passes here: without this line a database outage is invisible.
    logger.error('tenant resolution failed', { err, host, path: request.nextUrl.pathname })
    return new NextResponse('Serviço temporariamente indisponível.', { status: 503 })
  }

  if (!tenantInfo) {
    return new NextResponse('Site não encontrado.', { status: 404 })
  }
  const { slug: tenant, style } = tenantInfo

  const { pathname, search } = request.nextUrl

  // trailingSlash is handled here (skipTrailingSlashRedirect in next.config.ts).
  const policy = policyRedirect(pathname, search, style)
  if (policy) {
    // A plain URL: NextURL would re-apply its own trailing-slash formatting and drop the "/".
    return NextResponse.redirect(new URL(policy.location, request.nextUrl.origin), policy.status)
  }

  const url = request.nextUrl.clone()
  url.pathname = `/${tenant}${internalPath(pathname)}`

  // The site is embedded only by the admin's live preview.
  const response = NextResponse.rewrite(url)
  response.headers.set(
    'Content-Security-Policy',
    `frame-ancestors ${frameAncestors({ SERVER_URL: process.env.SERVER_URL, ADMIN_HOST: adminHost })}`,
  )
  return response
}

export const config = {
  // Everything except Next.js internals and static files. /admin, /auth and /api are matched on
  // purpose: see isAdminPath and isPublicApiPath.
  matcher: ['/((?!_next/|next/|brand/|fonts/|favicon\\.ico|favicon\\.svg).*)'],
}
