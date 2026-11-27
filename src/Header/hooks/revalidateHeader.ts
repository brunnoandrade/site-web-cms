import type { CollectionAfterChangeHook } from 'payload'

import { changesPublished } from '../../utilities/changesPublished'
import { revalidateWeb } from '../../utilities/revalidateWeb'

export const revalidateHeader: CollectionAfterChangeHook = async ({ doc, previousDoc, req }) => {
  if (!req.context.disableRevalidate && changesPublished(doc, previousDoc, req.query?.autosave)) {
    await revalidateWeb({ req, tenant: doc.tenant, tags: ['header'] })
  }

  return doc
}
