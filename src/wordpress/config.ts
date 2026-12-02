/** Where the blog migration reads from and writes to (script and admin button share it). */
export const DEFAULT_BLOG_SOURCE = 'https://www.digio.com.br/blog'

export const blogSource = (): string => process.env.WP_BLOG_URL || DEFAULT_BLOG_SOURCE

/** The property that receives the posts migrated by the admin button. */
export const BLOG_MIGRATION_TENANT = 'digio'

/** A running migration touches its record at least this often; silence means the server stopped. */
export const HEARTBEAT_MS = 15_000
export const STALE_AFTER_MS = HEARTBEAT_MS * 4
