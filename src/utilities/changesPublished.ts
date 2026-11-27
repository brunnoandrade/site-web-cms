type Versioned = { _status?: string | null } | null | undefined

/**
 * Whether a save may change what visitors see: a publish, or taking a published document offline.
 * Autosaved drafts (one per keystroke in the admin) never do.
 */
export const changesPublished = (doc: Versioned, previousDoc: Versioned, autosave?: unknown) => {
  if (doc?._status === 'published') return true
  if (String(autosave) === 'true') return false
  return previousDoc?._status === 'published'
}
