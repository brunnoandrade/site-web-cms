/**
 * Pictures of the examples shown on the catalog's cards. They are files, so the gallery opens
 * without rendering any page; `npm run design-system:thumbs` writes them again.
 */
import manifest from './thumbnails.json'

/** File name of a sample's picture; samples may be paths of the site ("/central-de-ajuda/"). */
export const thumbnailName = (sample: string): string =>
  sample.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'home'

/** Address of the picture of each sample of a property; missing ones were not generated yet. */
export const thumbnailsOf = (tenant: string): Record<string, string> =>
  (manifest as Record<string, Record<string, string>>)[tenant] ?? {}
