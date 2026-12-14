import type { PayloadRequest } from 'payload'
import { describe, expect, it, vi } from 'vitest'

import { isDraftOverLive, liveBefore } from './liveDocument'

const request = (live: unknown, query: Record<string, unknown> = {}) =>
  ({
    context: {},
    query,
    payload: { findByID: vi.fn(async () => live) },
  }) as unknown as PayloadRequest

const published = { id: 1, _status: 'published' }
const draft = { id: 1, _status: 'draft' }

describe('liveBefore', () => {
  it('prefers the live document kept before the change over the previous version', () => {
    const req = request(null)
    req.context['live:pages:1'] = published
    expect(liveBefore(req, 'pages', 1, draft)).toBe(published)

    req.context['live:pages:1'] = null
    expect(liveBefore(req, 'pages', 1, published)).toBeNull()
  })

  it('falls back to a published previous version', () => {
    expect(liveBefore(request(null), 'pages', 1, published)).toBe(published)
    expect(liveBefore(request(null), 'pages', 1, draft)).toBeNull()
  })
})

describe('isDraftOverLive', () => {
  it('is true for a draft saved while the document stays published', async () => {
    expect(await isDraftOverLive(request(published), 'pages', draft, published)).toBe(true)
  })

  it('is false when the document went offline or was published', async () => {
    expect(await isDraftOverLive(request(draft), 'pages', draft, published)).toBe(false)
    expect(await isDraftOverLive(request(published), 'pages', published, published)).toBe(false)
  })

  it('takes an autosave as a draft without looking it up', async () => {
    const req = request(published, { autosave: 'true' })
    expect(await isDraftOverLive(req, 'pages', draft, null)).toBe(true)
    expect(req.payload.findByID).not.toHaveBeenCalled()
  })
})
