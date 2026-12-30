/**
 * Blog migration from the current WordPress. Run from the repository root:
 *
 *   npm run blog:migrate tenant=digio [source=https://www.digio.com.br/blog] [limit=20 | latest=10] [dry-run] [force]
 *
 * - dry-run: reads and converts everything, writes nothing;
 * - force:   re-imports posts even when unchanged in WordPress;
 * - limit:   only the first N posts (oldest first), to test;
 * - latest:  only the N newest posts, to test what the site shows.
 * Safe to run again: nothing is duplicated (see src/wordpress/migrate.ts).
 */
import config from '@payload-config'
import { getPayload } from 'payload'

import { revalidateAllWeb } from '../src/utilities/revalidateWeb'
import { blogSource } from '../src/wordpress/config'
import { migrateWordPress } from '../src/wordpress/migrate'
import { formatReport, reportHasProblems } from '../src/wordpress/report'
import { print } from './cli-output'

const args = process.argv.slice(2)
const option = (name: string) =>
  args.find((arg) => arg.startsWith(`${name}=`))?.slice(name.length + 1)
const flag = (name: string) => args.includes(name)

const tenant = option('tenant')
if (!tenant) {
  console.error(
    'Uso: npm run blog:migrate tenant=<slug> [source=<url do blog>] [limit=N | latest=N] [dry-run] [force]',
  )
  process.exit(1)
}

const source = option('source') ?? blogSource()
const latest = option('latest') ? Number(option('latest')) : undefined
const limit = latest ?? (option('limit') ? Number(option('limit')) : undefined)
const dryRun = flag('dry-run')

print(
  `Migrando ${source} -> propriedade "${tenant}"${dryRun ? ' (simulação, nada será gravado)' : ''}`,
)

const payload = await getPayload({ config })
const started = Date.now()
const report = await migrateWordPress(payload, {
  source,
  tenant,
  limit,
  newest: latest !== undefined,
  dryRun,
  force: flag('force'),
  log: (message) => print(`  ${message}`),
})

print(`\n${formatReport(report).join('\n')}`)

if (!dryRun) {
  print(
    (await revalidateAllWeb())
      ? '\nCache do site atualizado.'
      : '\nSite fora do ar: o cache atualiza no próximo acesso.',
  )
}
print(`Tempo: ${Math.round((Date.now() - started) / 1000)}s`)

process.exit(reportHasProblems(report) ? 1 : 0)
