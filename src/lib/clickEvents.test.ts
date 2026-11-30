import { describe, expect, it } from 'vitest'

import { clickEvent, eventLabel, gtmClickId, pageCategory } from './clickEvents'

describe('pageCategory', () => {
  it('follows the current site', () => {
    expect(pageCategory('/')).toBe('digio-home')
    expect(pageCategory('/digioconta')).toBe('digio-conta')
    expect(pageCategory('/pix/')).toBe('digio-pix')
  })
})

describe('eventLabel', () => {
  it('drops accents and line breaks and joins with hyphens', () => {
    expect(eventLabel('  Crédito do\nTrabalhador ')).toBe('credito-do-trabalhador')
    expect(eventLabel('Peça seu cartão')).toBe('peca-seu-cartao')
  })
})

describe('clickEvent', () => {
  it('names the header and the footer whatever the page', () => {
    expect(clickEvent({ zone: 'menu', pathname: '/x', text: 'Blog' })).toEqual({
      event: 'eventTracking',
      category: 'digio-menu',
      action: 'clique',
      label: 'blog',
    })
    expect(clickEvent({ zone: 'footer', pathname: '/', text: 'Blog' })?.category).toBe(
      'digio-footer',
    )
  })

  it('keeps the action of the element', () => {
    expect(
      clickEvent({ zone: 'page', pathname: '/', text: 'Conta', action: 'card' }),
    ).toMatchObject({ category: 'digio-home', action: 'card' })
  })

  it('ignores an element without text', () => {
    expect(clickEvent({ zone: 'page', pathname: '/', text: ' ' })).toBeNull()
  })
})

describe('gtmClickId', () => {
  const cta = 'https://consignadoprivado.digio.com.br/?utm_source=site'

  it('names the header button by screen width', () => {
    expect(gtmClickId({ slot: 'header-cta', href: cta, narrow: false })).toBe('btn_fgts_header')
    expect(gtmClickId({ slot: 'header-cta', href: cta, narrow: true })).toBe(
      'btn_fgts_header_mobile',
    )
  })

  it('only when the link goes where the current one goes', () => {
    expect(gtmClickId({ slot: 'header-cta', href: '/outra', narrow: false })).toBeNull()
    expect(gtmClickId({ href: cta, narrow: false })).toBeNull()
  })

  it('names the two banners', () => {
    expect(
      gtmClickId({
        action: 'banner',
        href: 'https://credito-trabalhador.digio.com.br/?utm_source=site',
        narrow: false,
      }),
    ).toBe('banner-item-3')
    expect(
      gtmClickId({ action: 'card', href: 'https://www.digio.com.br/consignado', narrow: false }),
    ).toBe('banner-item-5')
  })
})
