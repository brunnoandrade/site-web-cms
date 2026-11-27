import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

import { themeStyle } from './themes'

// One property theme must never change how another looks (docs/design-system.md).
const src = path.resolve(__dirname, '..')

const sources = readdirSync(src, { recursive: true, encoding: 'utf8' })
  .filter((file) => /\.(tsx?|css)$/.test(file) && !/\.test\.tsx?$/.test(file))
  .map((file) => ({
    file: file.split(path.sep).join('/'),
    code: readFileSync(path.join(src, file), 'utf8'),
  }))

const digioCss = readFileSync(path.join(src, 'app/(frontend)/digio.css'), 'utf8')

describe('theme isolation', () => {
  it('scopes every rule of digio.css to the Digio theme', () => {
    const selectors = digioCss
      .replace(/\/\*[\s\S]*?\*\//g, '')
      // Utilities only apply where a class asks for them (checked below).
      .replace(/@utility [^{]+\{(?:[^{}]|\{[^{}]*\})*\}/g, '')
      .replace(/@custom-variant[^;]+;/g, '')
      .match(/[^{}]+(?=\{)/g)

    expect(selectors).not.toBeNull()
    for (const selector of selectors ?? []) {
      expect(selector.trim().startsWith("[data-theme='digio']"), selector.trim()).toBe(true)
    }
  })

  it('uses the Digio type styles only behind the `digio:` variant', () => {
    const loose = sources.flatMap(({ file, code }) =>
      file.endsWith('.css')
        ? []
        : (code.match(/[^\s'"`]*\bds-(display|heading)-\d/g) ?? [])
            .filter((name) => !name.startsWith('digio:'))
            .map((name) => `${file}: ${name}`),
    )

    expect(loose).toEqual([])
  })

  it('reads the Digio tokens only inside the Digio theme', () => {
    const outside = sources
      .filter(({ code }) => code.includes('--ds-'))
      .map(({ file }) => file)
      .sort()

    expect(outside).toEqual(['lib/digioTokens.ts', 'lib/themes.ts'])
  })

  it('does not leak Digio variables into the other themes', () => {
    const other = JSON.stringify(themeStyle('uber-conta'))

    expect(other).not.toContain('--ds-')
  })
})
