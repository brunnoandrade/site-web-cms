/**
 * Structured logger: one JSON line per event on stdout/stderr. The cluster collects the output
 * and ships it to CloudWatch; this app never talks to CloudWatch itself. Filter in Logs Insights
 * by `source` (database, storage, sso, app) to tell where an error came from. Rules and
 * ready-made queries in docs/observabilidade.md.
 *
 * Never log secrets, tokens, cookies, e-mails or request bodies: only the fields below.
 */

import pino, { type Logger } from 'pino'
import pretty from 'pino-pretty'

export type LogLevel = 'debug' | 'info' | 'warn' | 'error'
export type LogSource = 'database' | 'storage' | 'sso' | 'app'

const LEVELS: Record<LogLevel, number> = { debug: 10, info: 20, warn: 30, error: 40 }

export type LogFields = {
  source?: LogSource
  err?: unknown
  [key: string]: unknown
}

function threshold(): number {
  const wanted = (process.env.LOG_LEVEL || 'info').toLowerCase() as LogLevel
  return LEVELS[wanted] ?? LEVELS.info
}

/** Walks `cause` (Drizzle and Payload wrap the original pg error) with a depth guard. */
function chainOf(err: unknown): Record<string, unknown>[] {
  const chain: Record<string, unknown>[] = []
  let current: unknown = err
  for (let i = 0; i < 5 && current && typeof current === 'object'; i++) {
    chain.push(current as Record<string, unknown>)
    current = (current as { cause?: unknown }).cause
  }
  return chain
}

const NETWORK_DB_CODES = new Set(['ECONNREFUSED', 'ECONNRESET', 'ETIMEDOUT', 'ENOTFOUND', 'EPIPE'])

/** pg SQLSTATE classes: 08 connection, 28 auth, 40 rollback, 53 resources, 57 operator, 42 syntax/schema, 23 integrity. */
const DB_SQLSTATE = /^(08|22|23|25|28|40|42|53|54|55|57|58)[0-9A-Z]{3}$/

/** Best guess of where an error came from. Explicit `source` always wins over this. */
export function classifyError(err: unknown): LogSource {
  for (const e of chainOf(err)) {
    const code = typeof e.code === 'string' ? e.code : ''
    const name = typeof e.name === 'string' ? e.name : ''
    const message = typeof e.message === 'string' ? e.message : ''
    const stack = typeof e.stack === 'string' ? e.stack : ''

    if (DB_SQLSTATE.test(code)) return 'database'
    if (NETWORK_DB_CODES.has(code) && /\bpg\b|postgres|5432|pool/i.test(`${message} ${stack}`)) {
      return 'database'
    }
    if (
      name === 'DrizzleQueryError' ||
      /\b(connection terminated|too many clients|remaining connection slots|timeout exceeded when trying to connect|password authentication failed)\b/i.test(
        message,
      ) ||
      /node_modules\/(pg|pg-pool|drizzle-orm)\b/.test(stack.split('\n').slice(0, 3).join('\n'))
    ) {
      return 'database'
    }
    if (
      /^(S3|NoSuchBucket|NoSuchKey|AccessDenied)/.test(name) ||
      '$metadata' in e ||
      /@aws-sdk|@smithy/.test(stack.split('\n').slice(0, 3).join('\n'))
    ) {
      return 'storage'
    }
    if (
      name === 'ResponseBodyError' ||
      name === 'AuthorizationResponseError' ||
      /openid-client/.test(stack.split('\n').slice(0, 3).join('\n'))
    ) {
      return 'sso'
    }
  }
  return 'app'
}

/**
 * Drizzle puts the bound query parameters in the message ("Failed query: ...\nparams: a,b"), and
 * they can hold e-mails, tokens or hashes. Keep the SQL, drop everything from "params:" on.
 */
function withoutParams(text: string): string {
  const at = text.indexOf('\nparams:')
  return at === -1 ? text : text.slice(0, at)
}

/** Safe shape of an error for a log line: no request data, bounded stack. */
export function serializeError(err: unknown): Record<string, unknown> {
  if (!(err instanceof Error)) return { message: String(err) }
  const out: Record<string, unknown> = { name: err.name, message: withoutParams(err.message) }
  const anyErr = err as Error & { code?: unknown; severity?: unknown; detail?: unknown }
  if (typeof anyErr.code === 'string') out.code = anyErr.code
  if (typeof anyErr.severity === 'string') out.severity = anyErr.severity
  if (err.stack) out.stack = withoutParams(err.stack).split('\n').slice(0, 12).join('\n')
  const cause = (err as { cause?: unknown }).cause
  if (cause) {
    // The original driver error is usually the useful one (code, hostname).
    out.cause = cause instanceof Error ? serializeError(cause) : { message: String(cause) }
  }
  return out
}

/** JSON in production (what CloudWatch reads); one readable line locally. LOG_FORMAT overrides. */
function isJsonFormat(): boolean {
  const wanted = process.env.LOG_FORMAT
  if (wanted === 'json') return true
  if (wanted === 'pretty') return false
  return process.env.NODE_ENV === 'production'
}

/** One readable line for local development. */
export function formatPretty(line: Record<string, unknown>): string {
  const { time, level, service, source, msg, err, ...rest } = line
  void time
  void service
  const e = err as { message?: string; code?: string; cause?: { message?: string; code?: string } }
  const root = e?.cause ?? e
  const detail = e ? ` | ${root.code ? `${root.code} ` : ''}${root.message ?? e.message ?? ''}` : ''
  const extra = Object.keys(rest).length ? ` ${JSON.stringify(rest)}` : ''
  return `${String(level).toUpperCase()} [${String(source)}] ${String(msg)}${detail}${extra}`
}

/** Both outputs are pino loggers: errors go to stderr, the rest to stdout. Built once per format. */
const instances = new Map<string, Logger>()

function output(json: boolean, stream: 'stdout' | 'stderr'): Logger {
  const key = `${json ? 'json' : 'pretty'}:${stream}`
  let instance = instances.get(key)
  if (!instance) {
    instance = json
      ? pino(
          {
            level: 'debug',
            base: { service: 'web-platform' },
            timestamp: pino.stdTimeFunctions.isoTime,
            formatters: { level: (label) => ({ level: label }) },
            serializers: { err: (value: unknown) => value },
          },
          process[stream],
        )
      : pino(
          { level: 'debug', base: undefined, timestamp: false },
          pretty({
            sync: true,
            destination: stream === 'stderr' ? 2 : 1,
            colorize: false,
            ignore: 'pid,hostname,time,level',
            messageFormat: '{msg}',
            hideObject: true,
          }),
        )
    instances.set(key, instance)
  }
  return instance
}

function write(level: LogLevel, msg: string, fields: LogFields = {}) {
  if (LEVELS[level] < threshold()) return
  const { err, source, ...rest } = fields
  const resolved = source ?? (err === undefined ? 'app' : classifyError(err))
  const json = isJsonFormat()
  const out = output(json, level === 'error' ? 'stderr' : 'stdout')
  const errField = err !== undefined ? { err: serializeError(err) } : {}
  if (json) out[level]({ source: resolved, ...rest, ...errField }, msg)
  else out[level](formatPretty({ level, source: resolved, msg, ...rest, ...errField }))
}

export const logger = {
  debug: (msg: string, fields?: LogFields) => write('debug', msg, fields),
  info: (msg: string, fields?: LogFields) => write('info', msg, fields),
  warn: (msg: string, fields?: LogFields) => write('warn', msg, fields),
  error: (msg: string, fields?: LogFields) => write('error', msg, fields),
}
