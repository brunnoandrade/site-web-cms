/**
 * Read-only check of a database before a deploy: npm run db:check
 * (DATABASE_URL from the environment or .env; point it at the HML/PRD database).
 *
 * - fails when `payload_migrations` has the `dev` row (batch -1) that schema push leaves: with it the
 *   container's migrate asks an interactive question and the app never starts;
 * - lists the migrations the deploy will apply and those in the database that the code lacks.
 *
 * Never writes. Exit code 1 when the deploy would hang.
 */
import 'dotenv/config'

import { readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import pg from 'pg'

import { print } from './cli-output'

const MIGRATIONS_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '../src/migrations')

const codeMigrations = readdirSync(MIGRATIONS_DIR)
  .filter((file) => file.endsWith('.ts') && file !== 'index.ts')
  .map((file) => file.replace(/\.ts$/, ''))
  .sort()

async function main() {
  const url = process.env.DATABASE_URL
  if (!url) throw new Error('DATABASE_URL não definida')
  const { hostname, port, pathname } = new URL(url)
  print(`Banco: ${hostname}:${port || 5432}${pathname}`)

  const client = new pg.Client({ connectionString: url, connectionTimeoutMillis: 10_000 })
  await client.connect()
  try {
    const { rows: table } = await client.query(
      "select to_regclass('public.payload_migrations') is not null as exists",
    )
    if (!table[0]?.exists) {
      print(`Banco sem migrações: o deploy cria tudo (${codeMigrations.length} migrações).`)
      return
    }

    const { rows } = await client.query<{ name: string; batch: number | null }>(
      'select name, batch from payload_migrations order by created_at',
    )
    const dev = rows.filter((row) => Number(row.batch) === -1)
    const applied = new Set(rows.filter((row) => Number(row.batch) !== -1).map((row) => row.name))
    const pending = codeMigrations.filter((name) => !applied.has(name))
    const unknown = [...applied].filter((name) => !codeMigrations.includes(name))

    print(`Aplicadas: ${applied.size}`)
    print(
      pending.length
        ? `Pendentes (o deploy aplica):\n  ${pending.join('\n  ')}`
        : 'Pendentes: nenhuma',
    )
    if (unknown.length) {
      print(`No banco e fora do código (versão do código mais antiga?):\n  ${unknown.join('\n  ')}`)
    }

    if (dev.length) {
      print(
        '\nERRO: registro "dev" em payload_migrations (o schema foi alterado por push).\n' +
          'O migrate do container vai parar numa pergunta e o app não sobe.\n' +
          'Veja docs/banco-e-migracoes.md, "Registro dev no banco".',
      )
      process.exitCode = 1
      return
    }
    print('\nOK: sem registro "dev".')
  } finally {
    await client.end()
  }
}

main().catch((error: unknown) => {
  print(`Falha: ${error instanceof Error ? error.message : String(error)}`)
  process.exitCode = 1
})
