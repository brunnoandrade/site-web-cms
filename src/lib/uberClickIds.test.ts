import { describe, expect, it } from 'vitest'

import { uberClickTarget, type UberClickInput } from './uberClickIds'

const click = (input: Partial<UberClickInput>) =>
  uberClickTarget({
    pathname: '/pix',
    zone: 'page',
    section: '',
    kind: 'link',
    href: '/x',
    text: 'Texto',
    index: 0,
    ...input,
  })

describe('footer', () => {
  it('gives the class of the links and of the store badges', () => {
    expect(click({ zone: 'footer', text: 'Pix' })).toEqual({ className: 'nav-link link' })
    expect(
      click({ zone: 'footer', text: '', href: 'https://apps.apple.com/br/app/uber-conta/id1' }),
    ).toEqual({ className: 'nav-link' })
    expect(click({ zone: 'footer', text: '', href: '/x' })).toBeNull()
  })
})

describe('product page', () => {
  it('names the buttons of each section', () => {
    expect(click({ zone: 'hero', href: '#caracteristicas' })).toEqual({ id: 'hero-button' })
    expect(click({ zone: 'hero', index: 1, href: '/sobre' })).toBeNull()
    expect(click({ section: 'contratar' })).toEqual({ id: 'acquire-button' })
    expect(click({ section: 'aumente', pathname: '/credito-pessoal' })).toEqual({
      id: 'increase-button',
    })
    expect(click({ section: 'relacionadas', index: 0 })).toEqual({ id: 'related-button' })
    expect(click({ section: 'relacionadas', index: 2 })).toBeNull()
  })

  it('tells the blog button from the cards of the posts', () => {
    expect(click({ section: 'blog', href: 'https://medium.com/@ubercontabrasil' })).toEqual({
      id: 'blog-button',
    })
    expect(click({ section: 'blog', href: '/blog' })).toEqual({ id: 'blog-button' })
    expect(click({ section: 'blog', href: '/blog/um-post' })).toBeNull()
  })

  it('numbers the questions of the FAQ from zero', () => {
    expect(click({ section: 'ajuda', kind: 'summary', href: '', index: 3 })).toEqual({
      id: 'faq-item-3',
    })
    expect(click({ section: 'ajuda', href: '/central-de-ajuda' })).toEqual({ id: 'faq-button' })
  })
})

describe('home', () => {
  it('numbers the cards from one', () => {
    expect(click({ pathname: '/', section: 'atalhos', index: 2 })).toEqual({
      id: 'shortcut-item-3',
    })
    expect(click({ pathname: '/', section: 'emprestimo', index: 1 })).toEqual({
      id: 'lending-item-2',
    })
    expect(click({ pathname: '/', section: 'solucoes', index: 5 })).toEqual({
      id: 'solution-item-6',
    })
  })

  it('names the button of the solutions by its anchor link', () => {
    expect(click({ pathname: '/', section: 'solucoes', href: '#solucoes-lista' })).toEqual({
      id: 'solutions-button',
    })
  })
})

describe('other pages', () => {
  it('names the categories and the search of the help center', () => {
    expect(
      click({
        pathname: '/central-de-ajuda',
        href: '/central-de-ajuda/categorias?slug=conta-digital',
      }),
    ).toEqual({ id: 'category-link-conta-digital' })
    expect(click({ pathname: '/central-de-ajuda/', kind: 'input', href: '' })).toEqual({
      id: 'search',
    })
    expect(click({ pathname: '/central-de-ajuda', text: 'Ir para o app', href: '#' })).toEqual({
      id: 'divider-button-3',
    })
  })

  it('names the buttons of "Sobre"', () => {
    expect(click({ pathname: '/sobre', section: 'parceria' })).toEqual({ id: 'partner-button' })
    expect(click({ pathname: '/sobre', section: 'contato' })).toEqual({ id: 'talk-button' })
    expect(click({ pathname: '/sobre', href: 'https://digio.com.br' })).toEqual({
      id: 'divider-button-7',
    })
  })

  it('numbers the documents from the id the GTM waits for (76)', () => {
    const documents = { pathname: '/informacoes-financeiras', section: 'documentos' }
    expect(click({ ...documents, index: 0 })).toEqual({ id: 'documents-item-button-76' })
    expect(click({ ...documents, index: 10 })).toEqual({ id: 'documents-item-button-86' })
    expect(click({ ...documents, kind: 'summary', href: '', index: 7 })).toEqual({
      id: 'documents-dropdown-button',
    })
  })
})
