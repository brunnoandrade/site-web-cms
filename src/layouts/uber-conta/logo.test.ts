import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const root = process.cwd()

describe('Uber Conta header logo', () => {
  it('is a vector file with a viewBox, so it stays sharp at any density', () => {
    const svg = readFileSync(join(root, 'public/brand/uber-conta-logo.svg'), 'utf8')
    expect(svg).toMatch(/^<svg[^>]*viewBox="0 0 \d+ \d+"/)
    expect(svg).not.toMatch(/<image\b|data:image\//) // no embedded raster
  })

  it('is always rendered from that SVG, never from an uploaded raster', () => {
    const header = readFileSync(join(root, 'src/layouts/uber-conta/Header.client.tsx'), 'utf8')
    expect(header).toContain('/brand/uber-conta-logo.svg')
    expect(header).not.toMatch(/data\.logo\b/)
  })
})
