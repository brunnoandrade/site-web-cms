/**
 * Address of the design system catalog inside the admin.
 *
 * The admin screen shows the catalog in an iframe. The frame is served by the admin's own host
 * (same origin), not by the property's website: no signed link, no draft cookie across hosts, and
 * it works whatever domain the property has. The proxy rewrites this path to the internal route
 * `app/(frontend)/[tenant]/preview-design-system` and only the admin host answers it.
 *
 * Pure, so the proxy bundle can import it.
 */
const base = '/design-system-frame'

/** Address of the catalog of a property (the iframe `src`), relative to the admin's origin. */
export const designSystemFramePath = (tenantSlug: string): string =>
  `${base}/${encodeURIComponent(tenantSlug)}`

/**
 * Internal route of a request to the frame (`/design-system-frame/<property>[/<sample>]`),
 * or null when the path is not the frame's. Internal routes always end with a slash (see
 * `internalPath` in lib/urlPolicy.ts).
 */
export const designSystemFrameTarget = (pathname: string): string | null => {
  const match = /^\/design-system-frame\/([^/]+)(\/[^/]+)?\/?$/.exec(pathname)
  return match ? `/${match[1]}/preview-design-system${match[2] ?? ''}/` : null
}
