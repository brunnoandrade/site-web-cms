import type { CollectionBeforeChangeHook, CollectionSlug, PayloadRequest } from 'payload'

/**
 * What visitors see, for the revalidation hooks. The `previousDoc` Payload hands them is the
 * latest version, which is the draft when there is one pending: relying on it left unpublished
 * and moved documents on the site. The live document is the one in the collection's own table.
 */

type Live = { id: number | string; _status?: string | null }

// An autosave only ever writes a draft version: nothing to look up.
const isAutosave = (req: PayloadRequest) => String(req.query?.autosave) === 'true'

const contextKey = (collection: string, id: number | string) => `live:${collection}:${id}`

/** The published document as it is now, or null when visitors see none. */
export const liveDocument = async <T extends Live = Live>(
  req: PayloadRequest,
  collection: string,
  id: number | string,
): Promise<T | null> => {
  const doc = (await req.payload.findByID({
    collection: collection as CollectionSlug,
    id,
    depth: 0,
    draft: false,
    disableErrors: true,
    overrideAccess: true,
    req,
  })) as unknown as T | null

  return doc?._status === 'published' ? doc : null
}

/** beforeChange of the collections with drafts: keeps the live document for afterChange. */
export const rememberLive: CollectionBeforeChangeHook = async ({
  collection,
  data,
  operation,
  originalDoc,
  req,
}) => {
  if (
    operation === 'update' &&
    originalDoc?.id &&
    !req.context.disableRevalidate &&
    !isAutosave(req)
  ) {
    const live = await liveDocument(req, collection.slug, originalDoc.id)
    // Assigned after the await: the Local API may replace the req.context object meanwhile.
    req.context[contextKey(collection.slug, originalDoc.id)] = live
  }
  return data
}

/**
 * The document visitors saw before this change. `previousDoc` only stands in when rememberLive
 * did not run (a creation).
 */
export const liveBefore = <T extends Live>(
  req: PayloadRequest,
  collection: string,
  id: number | string,
  previousDoc: T | undefined,
): T | null => {
  const kept = req.context[contextKey(collection, id)] as T | null | undefined
  if (kept !== undefined) return kept
  return previousDoc?._status === 'published' ? previousDoc : null
}

/** A draft saved over a published document: visitors still see the same thing. */
export const isDraftOverLive = async (
  req: PayloadRequest,
  collection: string,
  doc: Live,
  before: Live | null,
) => {
  if (doc._status === 'published') return false
  if (isAutosave(req)) return true
  return before !== null && (await liveDocument(req, collection, doc.id)) !== null
}
