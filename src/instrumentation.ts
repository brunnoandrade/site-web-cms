import type { Instrumentation } from 'next'

import { logger } from '@/lib/logger'

/**
 * Runs once per server instance. Process-level failures that no request handler caught would
 * otherwise vanish or kill the pod without a structured line.
 */
export function register() {
  if (process.env.NEXT_RUNTIME !== 'nodejs') return

  process.on('unhandledRejection', (reason) => {
    logger.error('unhandled promise rejection', { err: reason })
  })
  process.on('uncaughtException', (err) => {
    logger.error('uncaught exception', { err })
  })
}

/**
 * Every server error (pages, route handlers, server components, server actions) ends up here,
 * so there is no need for try/catch only to log. `source` says whether it was the database,
 * storage, SSO or the app itself.
 */
export const onRequestError: Instrumentation.onRequestError = (err, request, context) => {
  const digest =
    typeof err === 'object' && err !== null && 'digest' in err
      ? String((err as { digest: unknown }).digest)
      : undefined
  // Only the path: the query string can carry tokens (utm, preview secrets, SSO code).
  const path = request.path.split('?')[0]

  logger.error('request failed', {
    err,
    digest,
    method: request.method,
    path,
    routePath: context.routePath,
    routeType: context.routeType,
    renderSource: context.renderSource,
  })
}
