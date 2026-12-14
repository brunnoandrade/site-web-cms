import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import type { Page } from '@/payload-types'

import { isDraftOverLive, liveBefore } from '../../../utilities/liveDocument'
import { revalidateWeb } from '../../../utilities/revalidateWeb'

import { pagePath } from '@/routes'

export const revalidatePage: CollectionAfterChangeHook<Page> = async ({
  doc,
  previousDoc,
  req,
}) => {
  if (!req.context.disableRevalidate) {
    const before = liveBefore<Page>(req, 'pages', doc.id, previousDoc)
    if (await isDraftOverLive(req, 'pages', doc, before)) return doc

    const paths: string[] = []

    if (doc._status === 'published') paths.push(pagePath(doc.slug))

    // The address it was live at, when it moved or went offline.
    if (before && (before.slug !== doc.slug || doc._status !== 'published')) {
      paths.push(pagePath(before.slug))
    }

    if (paths.length > 0) {
      // Menu and footer links point to pages: a new address (or one going offline) changes them.
      const moved = before && (before.slug !== doc.slug || doc._status !== 'published')
      const tags = ['pages', 'pages-sitemap', ...(moved ? ['header', 'footer'] : [])]
      await revalidateWeb({ req, tenant: doc.tenant, paths, tags })
    }
  }
  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook<Page> = async ({ doc, req }) => {
  if (!req.context.disableRevalidate) {
    await revalidateWeb({
      req,
      tenant: doc?.tenant,
      paths: [pagePath(doc?.slug)],
      tags: ['pages', 'pages-sitemap', 'header', 'footer'],
    })
  }

  return doc
}
