import { describe, expect, it } from 'vitest'

import { anyBlockContent, exampleGroups, ownContent, usedIcons } from './examples'

const page = {
  id: 1,
  slug: 'home',
  hero: { type: 'brand' as const },
  layout: [
    { blockType: 'quickLinks', items: [{ icon: 'banknote' }] } as never,
    { blockType: 'cards', variant: 'product' } as never,
    { blockType: 'cards', variant: 'shortcut' } as never,
    { blockType: 'cards', variant: 'product' } as never,
  ],
}

const inner = {
  id: 2,
  slug: 'sobre-nos',
  hero: { type: 'cover' as const, size: 'half' as const },
  layout: [
    { blockType: 'steps', theme: 'navy' } as never,
    { blockType: 'steps', theme: 'light' } as never,
    { blockType: 'cards', variant: 'product' } as never,
  ],
}

describe('design system examples', () => {
  const groups = exampleGroups({
    pages: [page, inner],
    layout: 'digio',
    help: { index: '/central-de-ajuda/' },
  })
  const samplesOf = (id: string) => groups.find((group) => group.id === id)!.samples

  it('lists what the pages use, plus header, footer and help center', () => {
    expect(groups.map((group) => group.id)).toEqual([
      'header',
      'hero',
      'quickLinks',
      'cards',
      'steps',
      'footer',
      'help',
    ])
  })

  it('has one variant for each look in use, across the pages', () => {
    expect(samplesOf('cards')).toEqual([
      { id: 'own-home-cards-0', label: 'Produto' },
      { id: 'own-home-cards-1', label: 'Atalhos' },
    ])
    expect(samplesOf('steps').map((sample) => sample.label)).toEqual([
      'Padrão · fundo escuro',
      'Padrão · fundo branco',
    ])
    expect(samplesOf('hero').map((sample) => sample.label)).toEqual([
      'Fundo escuro',
      'Imagem de capa, meia altura',
    ])
  })

  it('has content for every sample made from a page', () => {
    const own = groups.flatMap((group) => group.samples).filter((s) => s.id.startsWith('own-'))

    expect(own.filter((sample) => !ownContent([page, inner], sample.id))).toEqual([])
    expect(ownContent([page], 'own-home-cards-9')).toBeNull()
    expect(ownContent([page], 'own-sobre-nos-steps-0')).toBeNull()
    expect(ownContent([page], 'cta')).toBeNull()
  })

  it('names samples by page slug and block type, never by database id', () => {
    const ids = groups.flatMap((group) => group.samples.map((sample) => sample.id))
    expect(ids).toEqual(expect.arrayContaining(['own-home-hero', 'own-home-quickLinks-0']))
    expect(ids).toContain('own-sobre-nos-steps-1')
    expect(ids.filter((id) => id.startsWith('own-')).some((id) => /own-\d/.test(id))).toBe(false)
  })

  it('keeps the address of a block when another one is added before it', () => {
    const moved = { ...page, layout: [{ blockType: 'steps' } as never, ...page.layout] }
    const before = ownContent([page], 'own-home-cards-1')
    expect(ownContent([moved], 'own-home-cards-1')).toEqual(before)
  })

  it('reads the hero of a page whose slug has hyphens', () => {
    const named = { ...inner, slug: 'central-de-ajuda' }
    expect(ownContent([named], 'own-central-de-ajuda-hero')).toMatchObject({ kind: 'hero' })
    expect(ownContent([named], 'own-central-de-ajuda-steps-0')).toMatchObject({ kind: 'block' })
  })

  it('gives the two looks of the header only to the Digio menu', () => {
    const header = exampleGroups({ pages: [], layout: 'uber-conta' })[0]

    expect(groups[0].samples).toHaveLength(2)
    expect(header.samples).toHaveLength(1)
  })

  it('takes a block from any of the pages', () => {
    expect(anyBlockContent([page, inner], 'block-steps')).toMatchObject({
      block: { blockType: 'steps' },
    })
    expect(anyBlockContent([page], 'block-steps')).toBeNull()
    expect(anyBlockContent([page, inner], 'steps')).toBeNull()
    expect(anyBlockContent([page, inner], 'style-steps-unknown')).toBeNull()
  })

  it('collects the icons in use', () => {
    expect(usedIcons(page, { buttonIcon: 'smartphone' }, { iconName: 'gem' })).toEqual([
      'banknote',
      'smartphone',
      'gem',
    ])
  })
})
