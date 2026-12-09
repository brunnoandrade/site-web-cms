/** Hosts of a database on the developer's machine (or the compose service of `docker-compose.yml`). */
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]', 'postgres'])

/**
 * Whether the connection string points at a local database. Payload's schema push is limited to
 * those: pushed against HML or PRD (for example a `payload run` script on a laptop with their
 * DATABASE_URL), it writes the `dev` row in `payload_migrations` and the container's next migrate
 * stops on an interactive question and never starts.
 */
export function isLocalDatabase(url: string | undefined): boolean {
  if (!url) return false
  try {
    return LOCAL_HOSTS.has(new URL(url).hostname)
  } catch {
    return false
  }
}
