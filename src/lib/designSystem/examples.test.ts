import { describe, expect, it } from 'vitest'

import { anyBlockContent, exampleGroups, ownContent, usedIcons } from './examples'

const page = {
  id: 1,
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
      { id: 'own-1-1', label: 'Produto' },
      { id: 'own-1-2', label: 'Atalhos' },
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
    expect(ownContent([page], 'own-1-9')).toBeNull()
    expect(ownContent([page], 'own-2-0')).toBeNull()
    expect(ownContent([page], 'cta')).toBeNull()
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
