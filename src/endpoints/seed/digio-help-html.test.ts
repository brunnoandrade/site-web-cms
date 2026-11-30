import { describe, expect, it } from 'vitest'

import { cleanHelpHtml, htmlText } from './digio-help-html'

describe('cleanHelpHtml', () => {
  it('drops editor styling and wraps loose text in paragraphs', () => {
    expect(
      cleanHelpHtml('<div style="x"><span>No app:</span><ol><li>Menu</li></ol>Pronto!</div>'),
    ).toBe('<p>No app:</p><ol><li>Menu</li></ol><p>Pronto!</p>')
  })

  it('moves an image out of its paragraph, keeping the order of the text', () => {
    expect(cleanHelpHtml('<p>Veja <img src="a.png"> aqui</p>')).toBe(
      '<p>Veja </p><img src="a.png"><p> aqui</p>',
    )
  })

  it('removes empty paragraphs without losing text', () => {
    const html = '<p><span><br></span></p><p><b>Oi</b></p>'
    expect(cleanHelpHtml(html)).toBe('<p><b>Oi</b></p>')
    expect(htmlText(cleanHelpHtml(html))).toBe(htmlText(html))
  })
})
