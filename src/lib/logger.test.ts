import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { classifyError, logger, serializeError } from './logger'

describe('classifyError', () => {
  it('detects a pg SQLSTATE, even wrapped in a cause', () => {
    const pg = Object.assign(new Error('relation "x" does not exist'), { code: '42P01' })
    const wrapped = new Error('Failed query', { cause: pg })
    expect(classifyError(wrapped)).toBe('database')
  })

  it('detects connection failures to the database', () => {
    const e = Object.assign(new Error('connect ECONNREFUSED 10.0.0.1:5432'), {
      code: 'ECONNREFUSED',
    })
    expect(classifyError(e)).toBe('database')
    expect(classifyError(new Error('timeout exceeded when trying to connect'))).toBe('database')
  })

  it('does not blame the database for unrelated network errors', () => {
    const e = Object.assign(new Error('connect ECONNREFUSED 10.0.0.9:8080'), {
      code: 'ECONNREFUSED',
    })
    expect(classifyError(e)).toBe('app')
  })

  it('detects storage (AWS SDK) errors', () => {
    const e = Object.assign(new Error('denied'), { name: 'AccessDenied', $metadata: {} })
    expect(classifyError(e)).toBe('storage')
  })

  it('falls back to app', () => {
    expect(classifyError(new TypeError('x is undefined'))).toBe('app')
    expect(classifyError('boom')).toBe('app')
  })
})

describe('serializeError', () => {
  it('keeps code and cause, drops non-error values safely', () => {
    const out = serializeError(
      new Error('outer', { cause: Object.assign(new Error('inner'), { code: '57P01' }) }),
    )
    expect(out.message).toBe('outer')
    expect((out.cause as { code: string }).code).toBe('57P01')
    expect(serializeError('text')).toEqual({ message: 'text' })
  })

  it('drops the bound query parameters Drizzle appends to the message', () => {
    const err = new Error(
      'Failed query: select * from users where email = $1\nparams: ana@example.com',
    )
    const out = serializeError(err)
    expect(JSON.stringify(out)).not.toContain('ana@example.com')
    expect(out.message).toBe('Failed query: select * from users where email = $1')
  })
})

describe('logger', () => {
  beforeEach(() => vi.stubEnv('LOG_FORMAT', 'json'))
  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
  })

  it('writes one JSON line with source, and errors go to stderr', () => {
    const err = vi.spyOn(process.stderr, 'write').mockImplementation(() => true)
    logger.error('query failed', { err: Object.assign(new Error('x'), { code: '53300' }) })
    const line = JSON.parse(String(err.mock.calls[0][0]))
    expect(line).toMatchObject({ level: 'error', source: 'database', msg: 'query failed' })
    expect(line.err.code).toBe('53300')
  })

  it('respects LOG_LEVEL', () => {
    vi.stubEnv('LOG_LEVEL', 'error')
    const out = vi.spyOn(process.stdout, 'write').mockImplementation(() => true)
    logger.info('hidden')
    expect(out).not.toHaveBeenCalled()
  })

  it('prints one readable line outside production', () => {
    vi.stubEnv('LOG_FORMAT', 'pretty')
    const err = vi.spyOn(process.stderr, 'write').mockImplementation(() => true)
    logger.error('readiness check failed', {
      err: new Error('x', { cause: Object.assign(new Error('boom'), { code: '57P01' }) }),
    })
    expect(String(err.mock.calls[0][0])).toBe(
      'ERROR [database] readiness check failed | 57P01 boom\n',
    )
  })
})
