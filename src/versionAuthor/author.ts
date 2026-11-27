/** Name shown for changes made without a logged-in user (seed, migration and other scripts). */
export const SYSTEM_AUTHOR = 'Sistema'

type Author = { name?: string | null; email?: string | null } | null | undefined

/**
 * Text kept on the version itself, so the history still says who it was after the account is
 * renamed or deleted.
 */
export const authorName = (user: Author): string => {
  if (!user) return SYSTEM_AUTHOR
  const name = user.name?.trim()
  if (name && user.email) return `${name} (${user.email})`
  return name || user.email || SYSTEM_AUTHOR
}

/** Versions saved before authorship was recorded have no name. */
export const versionAuthorLabel = (name: unknown, language: string): string => {
  if (typeof name === 'string' && name) return name
  return language === 'en' ? 'Not recorded' : 'Não registrado'
}
