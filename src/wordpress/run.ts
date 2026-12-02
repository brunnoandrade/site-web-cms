import type { Payload } from 'payload'

import { revalidateAllWeb } from '../utilities/revalidateWeb'
import { BLOG_MIGRATION_TENANT, blogSource, HEARTBEAT_MS } from './config'
import { migrateWordPress } from './migrate'
import { formatReport, reportHasProblems } from './report'

const MAX_LOG_LINES = 400

export type RunOptions = {
  id: number
  dryRun: boolean
  force: boolean
}

const context = { disableRevalidate: true }

/**
 * Runs the migration for the admin button and records progress in its `blog-migrations` document.
 * Never throws: the outcome is the document's status. The caller does not await it: the request
 * returns right away and the work goes on in this process (single long-running server).
 */
export async function runBlogMigration(payload: Payload, { id, dryRun, force }: RunOptions) {
  const lines: string[] = []
  let writing = Promise.resolve()

  const save = (data: Record<string, unknown>) => {
    // One write at a time, in order, so a late heartbeat never overwrites the final status.
    writing = writing
      .then(() =>
        payload.update({
          collection: 'blog-migrations',
          id,
          data: { log: lines.join('\n'), ...data } as never,
          overrideAccess: true,
          context,
        }),
      )
      .then(() => undefined)
      .catch((err) => payload.logger.error({ err }, 'blog migration: could not save progress'))
    return writing
  }

  const log = (message: string) => {
    lines.push(`${new Date().toISOString().slice(11, 19)} ${message}`)
    if (lines.length > MAX_LOG_LINES) lines.splice(0, lines.length - MAX_LOG_LINES)
  }

  const heartbeat = setInterval(() => void save({}), HEARTBEAT_MS)
  try {
    log(`Origem: ${blogSource()} -> propriedade "${BLOG_MIGRATION_TENANT}"`)
    const report = await migrateWordPress(payload, {
      source: blogSource(),
      tenant: BLOG_MIGRATION_TENANT,
      dryRun,
      force,
      log,
    })

    for (const line of formatReport(report)) log(line)
    if (!dryRun) {
      log(
        (await revalidateAllWeb())
          ? 'Cache do site atualizado.'
          : 'Site fora do ar: o cache atualiza no próximo acesso.',
      )
    }
    clearInterval(heartbeat)
    await save({
      status: reportHasProblems(report) ? 'completed-with-problems' : 'succeeded',
      finishedAt: new Date().toISOString(),
      report,
    })
  } catch (err) {
    clearInterval(heartbeat)
    log(`Falhou: ${(err as Error).message}`)
    payload.logger.error({ err }, 'blog migration failed')
    await save({ status: 'failed', finishedAt: new Date().toISOString() })
  }
}
