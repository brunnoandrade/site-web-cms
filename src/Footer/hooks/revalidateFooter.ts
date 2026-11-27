import type { CollectionAfterChangeHook } from 'payload'

import { changesPublished } from '../../utilities/changesPublished'
import { revalidateWeb } from '../../utilities/revalidateWeb'

export const revalidateFooter: CollectionAfterChangeHook = async ({ doc, previousDoc, req }) => {
  if (!req.context.disableRevalidate && changesPublished(doc, previousDoc, req.query?.autosave)) {
    await revalidateWeb({ req, tenant: doc.tenant, tags: ['footer'] })
  }

  return doc
}
