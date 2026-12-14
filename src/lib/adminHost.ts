/**
 * Host that may serve the CMS (/admin and the SSO routes), set by ADMIN_HOST.
 * Empty means no restriction (local development): the admin answers on every domain.
 *
 * A value without a port (admin.digio.com.br) matches the host whatever the port;
 * a value with a port (localhost:3000) must match it exactly.
 */
const normalize = (value: string) => value.trim().toLowerCase()

export function isAdminHostAllowed(host: string, adminHost: string | undefined): boolean {
  const allowed = normalize(adminHost ?? '')
  if (!allowed) return true

  const current = normalize(host)
  if (allowed.includes(':')) return current === allowed
  return current.split(':')[0] === allowed
}

/** True when ADMIN_HOST is set and `host` is that host. */
export function isAdminHost(host: string, adminHost: string | undefined): boolean {
  return Boolean(normalize(adminHost ?? '')) && isAdminHostAllowed(host, adminHost)
}

/**
 * What this instance serves, set by APP_ROLE. The same image is deployed twice: `web` (public,
 * never answers the CMS) and `admin`. Empty: a single instance with everything (`all`).
 *
 * Unlike ADMIN_HOST, it does not depend on anything the request says, so no header gets around it.
 * An unknown value counts as `web`: a typo must not open the CMS to the public.
 */
export function appRole(value: string | undefined): 'all' | 'admin' | 'web' {
  const role = normalize(value ?? '')
  if (!role) return 'all'
  return role === 'admin' ? 'admin' : 'web'
}

const withoutTrailingSlash = (pathname: string) =>
  pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname

/**
 * API routes that the public site (or the platform probes) call on any host.
 * Every other /api route is Payload's REST API (login, writes, drafts) and answers only on the
 * admin host, so a tenant's public domain does not expose it.
 */
const publicApiPaths = ['/api/health', '/api/health/ready', '/api/help-suggest']

export function isPublicApiPath(pathname: string): boolean {
  return publicApiPaths.includes(withoutTrailingSlash(pathname))
}

/** The revalidation webhook: not public, only the app itself calls it (see isInternalCall). */
export function isRevalidatePath(pathname: string): boolean {
  return withoutTrailingSlash(pathname) === '/api/revalidate'
}

/**
 * True when the request was addressed to the internal Service, the host of WEB_INTERNAL_URL.
 * X-Forwarded-Host, when present, must be the same: an ingress or CDN puts the public domain
 * there, so a request coming from outside does not pass by forging only Host.
 * False when WEB_INTERNAL_URL is not set.
 */
export function isInternalCall(
  host: string | null,
  forwardedHost: string | null,
  internalURL: string | undefined,
): boolean {
  if (!host || !internalURL || !URL.canParse(internalURL)) return false

  const internal = new URL(internalURL).host
  return normalize(host) === internal && normalize(forwardedHost ?? host) === internal
}
