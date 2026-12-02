import { describe, expect, it } from 'vitest'

import { extractFaq } from './faq'
import { attachMediaToImages, cleanWordPressHtml, unwrapProxyURL } from './html'
import { fetchSeo } from './migrate'
import { decodeEntities, parseSeoHead } from './seo'

const siteOrigins = ['https://www.digio.com.br', 'https://digio.com.br']

describe('parseSeoHead', () => {
  it('reads title (without the blog suffix), description, image and canonical', () => {
    const head = `<html><head>
      <title>Bets: o que são | Blog do Digio</title>
      <meta name="description" content="Descubra o que são bets.">
      <meta property="og:title" content="Bets: o que são | Blog do Digio">
      <meta property="og:image" content="https://www.digio.com.br/blog/wp-content/uploads/2026/09/capa.png">
      <link rel="canonical" href="https://www.digio.com.br/blog/noticias/bets/">
    </head></html>`
    expect(parseSeoHead(head)).toEqual({
      title: 'Bets: o que são',
      description: 'Descubra o que são bets.',
      image: 'https://www.digio.com.br/blog/wp-content/uploads/2026/09/capa.png',
      canonical: 'https://www.digio.com.br/blog/noticias/bets/',
    })
  })

  it('returns nulls when the head has nothing', () => {
    expect(parseSeoHead('<html><head></head></html>')).toEqual({
      title: null,
      description: null,
      image: null,
      canonical: null,
    })
  })
})

describe('decodeEntities', () => {
  it('decodes WordPress titles', () => {
    expect(decodeEntities('Caf&#233; &amp; cr&eacute;dito &#8211; guia')).toBe(
      'Café & crédito – guia',
    )
  })
})

describe('cleanWordPressHtml', () => {
  it('unwraps Word spans and drops noisy attributes', () => {
    const { html } = cleanWordPressHtml(
      '<p class="x" style="color:red"><span class="TextRun"><span class="NormalTextRun">Olá</span></span> mundo</p>',
      { siteOrigins },
    )
    expect(html).toBe('<p>Olá mundo</p>')
  })

  it('makes links to the site relative and keeps external links', () => {
    const { html } = cleanWordPressHtml(
      '<p><a href="https://www.digio.com.br/blog/noticias/x/?utm=1#topo">post</a> <a href="https://www.bcb.gov.br/">BC</a></p>',
      { siteOrigins },
    )
    expect(html).toContain('href="/blog/noticias/x/?utm=1#topo"')
    expect(html).toContain('href="https://www.bcb.gov.br/"')
  })

  it('turns YouTube iframes into links', () => {
    const { html, videos } = cleanWordPressHtml(
      '<iframe title="Como usar o app" src="https://www.youtube.com/embed/abc123XYZ?feature=oembed"></iframe>',
      { siteOrigins },
    )
    expect(videos).toBe(1)
    expect(html).toBe(
      '<p><a href="https://www.youtube.com/watch?v=abc123XYZ">Como usar o app</a></p>',
    )
  })

  it('lists images and WordPress file links', () => {
    const result = cleanWordPressHtml(
      '<p><img src="https://www.digio.com.br/blog/wp-content/uploads/a.png"><img src="https://www.digio.com.br/blog/wp-content/uploads/a.png"></p><a href="https://www.digio.com.br/blog/wp-content/uploads/tabela.pdf">PDF</a>',
      { siteOrigins },
    )
    expect(result.images).toEqual(['https://www.digio.com.br/blog/wp-content/uploads/a.png'])
    expect(result.wpContentLinks).toEqual([
      'https://www.digio.com.br/blog/wp-content/uploads/tabela.pdf',
    ])
  })
})

describe('images become blocks (Lexical drops images inside paragraphs)', () => {
  it('lifts an image out of its paragraph', () => {
    expect(cleanWordPressHtml('<p><img src="a.png"></p>', { siteOrigins }).html).toBe(
      '<img src="a.png">',
    )
  })

  it('unwraps links to the image file', () => {
    const { html, wpContentLinks } = cleanWordPressHtml(
      '<p><a href="https://www.digio.com.br/blog/wp-content/uploads/a.png"><img src="https://www.digio.com.br/blog/wp-content/uploads/a.png"></a></p>',
      { siteOrigins },
    )
    expect(html).toBe('<img src="https://www.digio.com.br/blog/wp-content/uploads/a.png">')
    expect(wpContentLinks).toEqual([])
  })

  it('keeps the text before and after the image in order', () => {
    expect(cleanWordPressHtml('<p>antes <img src="a.png"> depois</p>', { siteOrigins }).html).toBe(
      '<p>antes </p><img src="a.png"><p> depois</p>',
    )
  })
})

describe('attachMediaToImages', () => {
  it('marks imported images for the Lexical converter and drops the others', () => {
    const html = attachMediaToImages(
      '<p><img src="a.png"><img src="b.png"></p>',
      new Map([['a.png', 7]]),
    )
    expect(html).toBe(
      '<p><img src="a.png" data-lexical-upload-relation-to="media" data-lexical-upload-id="7"></p>',
    )
  })
})

describe('content check', () => {
  it('reports structures lost in the conversion', async () => {
    const { countHtml, countLexical, describeLoss } = await import('./contentCheck')
    const before = countHtml('<ul><li>a</li></ul><img src="x"><h2>t</h2><a href="/x/">l</a>')
    const after = countLexical({
      root: {
        children: [{ type: 'heading' }, { type: 'paragraph', children: [{ type: 'link' }] }],
      },
    })
    expect(describeLoss(before, after)).toEqual(['0 de 1 itens de lista', '0 de 1 imagens'])
  })

  it('does not flag adjacent lists merged by Lexical (Word pastes one list per item)', async () => {
    const { countHtml, countLexical, describeLoss } = await import('./contentCheck')
    const before = countHtml('<ul><li>a</li></ul><ul><li>b</li></ul>')
    const after = countLexical({
      root: {
        children: [{ type: 'list', children: [{ type: 'listitem' }, { type: 'listitem' }] }],
      },
    })
    expect(describeLoss(before, after)).toEqual([])
  })
})

describe('numericUploadIDs', () => {
  it('turns string upload IDs into numbers', async () => {
    const { numericUploadIDs } = await import('./contentCheck')
    const state = { root: { children: [{ type: 'upload', value: '12' }, { type: 'paragraph' }] } }
    expect(numericUploadIDs(state).root.children[0]).toEqual({ type: 'upload', value: 12 })
  })
})

describe('unwrapProxyURL', () => {
  const proxied =
    'https://vpn.digio.com.br/proxy/02ca59f7/https/www.digio.com.br/blog/wp-content/uploads/a.png'

  it('restores a site address copied through the VPN proxy', () => {
    expect(cleanWordPressHtml(`<img src="${proxied}">`, { siteOrigins }).images).toEqual([
      'https://www.digio.com.br/blog/wp-content/uploads/a.png',
    ])
  })

  it('keeps addresses of other sites as they are', () => {
    const other = 'https://vpn.digio.com.br/proxy/02ca59f7/https/intranet.local/a.png'
    expect(unwrapProxyURL(other, siteOrigins)).toBe(other)
  })
})

describe('extractFaq', () => {
  const script = (body: string) => `<p>texto</p><script type="application/ld+json">${body}</script>`

  it('reads questions, tolerating line breaks and markup in the answers', () => {
    const html = script(`{"@type": "FAQPage", "mainEntity": [{"@type": "Question",
      "name": "O que é?", "acceptedAnswer": {"@type": "Answer", "text": "<p>Uma
      resposta &amp; tanto</p>"}}]}`)
    expect(extractFaq(html)).toEqual({
      items: [{ question: 'O que é?', answer: 'Uma resposta & tanto' }],
      invalid: 0,
    })
  })

  it('counts unreadable blocks', () => {
    expect(extractFaq(script('{"@type": "FAQPage",'))).toEqual({ items: [], invalid: 1 })
  })
})

describe('fetchSeo', () => {
  const respond =
    (body: string, status = 200) =>
    async () =>
      new Response(body, { status })

  it('fails when the post page cannot be read', async () => {
    await expect(fetchSeo(respond('', 404), 'https://x/a/')).rejects.toThrow('respondeu 404')
  })

  it('fails when the page has no title (block or challenge page)', async () => {
    await expect(fetchSeo(respond('<html></html>'), 'https://x/a/')).rejects.toThrow('sem título')
  })
})
