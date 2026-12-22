import { describe, expect, it } from 'vitest'

import { designSystemFramePath, designSystemFrameTarget } from './frame'

describe('design system frame', () => {
  it('builds the address of a property', () => {
    expect(designSystemFramePath('uber-conta')).toBe('/design-system-frame/uber-conta')
  })

  it('rewrites the catalog and its samples to the internal route', () => {
    expect(designSystemFrameTarget('/design-system-frame/digio')).toBe(
      '/digio/preview-design-system/',
    )
    expect(designSystemFrameTarget('/design-system-frame/digio/')).toBe(
      '/digio/preview-design-system/',
    )
    expect(designSystemFrameTarget('/design-system-frame/digio/block-quickLinks')).toBe(
      '/digio/preview-design-system/block-quickLinks/',
    )
  })

  it('ignores every other path', () => {
    for (const path of [
      '/',
      '/design-system-frame',
      '/design-system-frame/',
      '/design-system-frame/a/b/c',
      '/x/design-system-frame/digio',
    ]) {
      expect(designSystemFrameTarget(path)).toBeNull()
    }
  })
})
