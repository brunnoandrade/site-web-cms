import { describe, expect, it } from 'vitest'

import { forceCSS, mirrorRule, usesState } from './forcedStates'

describe('forced states of the catalog', () => {
  it('turns pseudo-classes into an attribute, keeping escaped class names', () => {
    expect(forceCSS('.hover\\:underline:hover')).toBe('.hover\\:underline[data-force~="hover"]')
    expect(forceCSS(':focus-visible')).toBe('[data-force~="focus-visible"]')
    expect(usesState('.dark\\:hover\\:bg-white')).toBe(false)
  })

  it('copies only the nested rules that depend on a state', () => {
    const copy = mirrorRule({
      cssText: '@layer utilities { .a { color: red; } .b { &:hover { color: blue; } } }',
      cssRules: [
        { cssText: '.a { color: red; }', selectorText: '.a', cssRules: [] },
        {
          cssText: '.b { &:hover { color: blue; } }',
          selectorText: '.b',
          cssRules: [{ cssText: '&:hover { color: blue; }', selectorText: '&:hover' }],
        },
      ],
    })

    expect(copy).toContain('@layer utilities')
    expect(copy).toContain('&[data-force~="hover"]')
    expect(copy).not.toContain('red')
  })

  it('ignores the touch screen condition of hover', () => {
    expect(forceCSS('&:hover { @media (hover: hover) { color: blue; } }')).toContain('@media all')
  })
})
