import { describe, expect, it } from 'vitest'

import { changesPublished } from './changesPublished'

const published = { _status: 'published' }
const draft = { _status: 'draft' }

describe('changesPublished', () => {
  it('refreshes the site on publish', () => {
    expect(changesPublished(published, draft)).toBe(true)
  })
  it('refreshes the site when a published document goes offline', () => {
    expect(changesPublished(draft, published)).toBe(true)
  })
  it('ignores drafts and autosaves', () => {
    expect(changesPublished(draft, draft)).toBe(false)
    expect(changesPublished(draft, published, 'true')).toBe(false)
    expect(changesPublished(draft, published, true)).toBe(false)
  })
})
