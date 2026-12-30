/**
 * Address on the current site of a path of the new one, while that area is not served by the CMS:
 * the path after `area` is kept. Without `base`, the path itself.
 */
export const onCurrentSite = (path: string, area: string, base: string | null | undefined) =>
  base && path.startsWith(`${area}/`)
    ? `${base.replace(/\/$/, '')}${path.slice(area.length)}`
    : path
