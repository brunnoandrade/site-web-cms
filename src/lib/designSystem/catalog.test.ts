import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

import { themeStyle } from '../themes'
import { colorGroups, typeStyles } from './catalog'
import { contrastLevel, contrastRatio, parseColor, toHex } from './color'

const globals = readFileSync(path.resolve(__dirname, '../../app/(frontend)/globals.css'), 'utf8')

const namesIn = (block: RegExp) =>
  [...(globals.match(block)?.[1] ?? '').matchAll(/^\s*(--[a-z0-9-]+):/gm)].map((match) => match[1])

const listed = (preset: string) =>
  colorGroups(preset).flatMap((group) => group.tokens.map((token) => token.name))

describe('design system catalog', () => {
  it('lists every color of globals.css', () => {
    const colors = [
      ...namesIn(/@theme \{([\s\S]*?)\n\}/).filter((name) => name.startsWith('--color-')),
      ...namesIn(/:root \{([\s\S]*?)\n\}/).filter(
        (name) =>
          !name.startsWith('--chart') && !name.startsWith('--sidebar') && name !== '--radius',
      ),
    ]

    expect(colors.length).toBeGreaterThan(30)
    expect(colors.filter((name) => !listed('uber-conta').includes(name))).toEqual([])
  })

  it.each(['digio', 'uber-conta'])('lists every color of the %s theme, once', (preset) => {
    const colors = Object.entries(themeStyle(preset) as Record<string, string>)
      .filter(([, value]) => /^(#|var\(|color-mix|linear-gradient|rgb)/.test(value))
      // Font families may start with var() too.
      .filter(([name]) => !name.startsWith('--font'))
      .map(([name]) => name)
    const names = listed(preset)

    expect(colors.filter((name) => !names.includes(name))).toEqual([])
    expect(new Set(names).size).toBe(names.length)
  })

  it('shows the palette only for a theme that has one', () => {
    expect(colorGroups('digio').map((group) => group.id)).toContain('palette')
    expect(colorGroups('uber-conta').map((group) => group.id)).not.toContain('palette')
  })

  it('gives each theme its own type styles', () => {
    expect(typeStyles('digio')[0].className).toContain('digio:')
    expect(typeStyles('uber-conta').some((style) => style.className.includes('digio:'))).toBe(false)
  })
})

describe('design system colors', () => {
  it('reads computed colors', () => {
    expect(toHex(parseColor('rgb(18, 38, 98)')!)).toBe('#122662')
    expect(toHex(parseColor('rgba(180, 208, 255, 0.5)')!)).toBe('#b4d0ff80')
    expect(toHex(parseColor('color(srgb 1 1 1 / 0.36)')!)).toBe('#ffffff5c')
    // color1-800 (#122662) at 10%, as the browser reports a `color-mix` in oklab.
    expect(toHex(parseColor('oklab(0.294356 -0.00795464 -0.109187 / 0.1)')!)).toBe('#1226621a')
    expect(parseColor('none')).toBeNull()
  })

  it('computes the WCAG contrast', () => {
    const black = parseColor('rgb(0, 0, 0)')!
    const white = parseColor('rgb(255, 255, 255)')!

    expect(contrastRatio(black, white)).toBeCloseTo(21)
    expect(contrastLevel(4.6)).toBe('AA')
    expect(contrastLevel(2)).toBe('Reprovado')
  })
})
