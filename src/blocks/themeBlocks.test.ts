import type { BlocksField, Field } from 'payload'
import { describe, expect, it, vi } from 'vitest'

import { Pages } from '../collections/Pages'
import { blocksOfTheme, filterBlocksByTheme, themeBlocks } from './themeBlocks'

const findLayout = (fields: Field[]): BlocksField | undefined => {
  for (const field of fields) {
    if (field.type === 'blocks' && field.name === 'layout') return field
    const nested = field.type === 'tabs' ? field.tabs.flatMap((tab) => tab.fields) : []
    const found = nested.length ? findLayout(nested) : undefined
    if (found) return found
  }
}

const run = (data: Record<string, unknown>, themePreset?: string) => {
  const findByID = vi.fn().mockResolvedValue({ themePreset })
  const args = { data, req: { payload: { findByID } } }
  return {
    findByID,
    result: filterBlocksByTheme(args as unknown as Parameters<typeof filterBlocksByTheme>[0]),
  }
}

describe('blocks per theme', () => {
  it('gives every page block to at least one theme, and lists no unknown block', () => {
    const registered = findLayout(Pages.fields)!.blocks.map((block) => block.slug)
    const listed = new Set(Object.values(themeBlocks).flat())

    expect([...listed].sort()).toEqual([...registered].sort())
  })

  it('offers only the blocks of the theme of the page property', async () => {
    const { result, findByID } = run({ tenant: 2 }, 'uber-conta')

    expect(await result).toEqual(themeBlocks['uber-conta'])
    expect(findByID).toHaveBeenCalledWith(expect.objectContaining({ id: 2 }))
  })

  it('accepts a populated property', async () => {
    const { result, findByID } = run({ tenant: { id: 1 } }, 'digio')

    expect(await result).toEqual(themeBlocks.digio)
    expect(findByID).toHaveBeenCalledWith(expect.objectContaining({ id: 1 }))
  })

  it('does not filter before a property is chosen', async () => {
    const { result, findByID } = run({})

    expect(await result).toBe(true)
    expect(findByID).not.toHaveBeenCalled()
  })

  it('falls back to Digio, like the site theme', () => {
    expect(blocksOfTheme(undefined)).toEqual(themeBlocks.digio)
  })
})
