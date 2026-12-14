import type { CollectionAfterChangeHook } from 'payload'

import { isDraftOverLive, liveBefore } from './liveDocument'
import { revalidateWeb } from './revalidateWeb'

/** Header and footer: refreshed when published or taken offline, never for a draft. */
export const revalidateLayout =
  (tag: 'header' | 'footer'): CollectionAfterChangeHook =>
  async ({ collection, doc, previousDoc, req }) => {
    if (req.context.disableRevalidate) return doc

    const before = liveBefore(req, collection.slug, doc.id, previousDoc)
    const published = doc._status === 'published'
    if (!published && !before) return doc
    if (await isDraftOverLive(req, collection.slug, doc, before)) return doc

    await revalidateWeb({ req, tenant: doc.tenant, tags: [tag] })
    return doc
  }
