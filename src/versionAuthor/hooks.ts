import type { CollectionBeforeChangeHook } from 'payload'

import { authorName } from './author'

const relationID = (value: unknown) =>
  value && typeof value === 'object' ? (value as { id?: unknown }).id : value

/**
 * Payload rewrites the latest version in place in two cases, which would erase who made it:
 * - autosave reuses the latest autosave version: when it belongs to someone else, it stops being
 *   an autosave, so a new version is created for the current user;
 * - unpublish overwrites the latest version, whatever it is: a copy is added on top of it and the
 *   copy is the one overwritten.
 */
export const keepPreviousAuthor: CollectionBeforeChangeHook = async ({
  collection,
  data,
  operation,
  originalDoc,
  req,
}) => {
  if (operation !== 'update' || !originalDoc?.id) return data

  const unpublishing = String(req.query?.unpublishAllLocales) === 'true'
  const autosaving = String(req.query?.autosave) === 'true'
  if (!unpublishing && !autosaving) return data

  const { docs } = await req.payload.db.findVersions({
    collection: collection.slug,
    limit: 1,
    pagination: false,
    req,
    sort: '-updatedAt',
    where: { parent: { equals: originalDoc.id } },
  })
  const latest = docs[0] as
    | (Record<string, unknown> & {
        id: number | string
        autosave?: boolean
        createdAt: string
        updatedAt: string
        version: Record<string, unknown>
      })
    | undefined
  if (!latest) return data

  if (unpublishing) {
    // One millisecond newer, so Payload picks the copy as the latest version.
    const updatedAt = new Date(new Date(latest.updatedAt).getTime() + 1).toISOString()
    await req.payload.db.createVersion({
      autosave: false,
      collectionSlug: collection.slug,
      createdAt: new Date().toISOString(),
      parent: originalDoc.id,
      req,
      updatedAt,
      versionData: { ...latest.version, updatedAt } as never,
    })
  } else if (
    latest.autosave &&
    String(relationID(latest.version.lastChangedBy)) !== String(req.user?.id)
  ) {
    await req.payload.db.updateVersion({
      id: latest.id,
      collection: collection.slug,
      req,
      versionData: { ...latest, autosave: false } as never,
    })
  }

  return data
}

/** Runs on every create, update and version restore: the author always comes from the session. */
export const setChangeAuthor: CollectionBeforeChangeHook = ({ data, req }) => ({
  ...data,
  lastChangedBy: req.user?.id ?? null,
  lastChangedByName: authorName(req.user),
})
