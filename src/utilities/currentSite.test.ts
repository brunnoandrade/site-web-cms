import { describe, expect, it } from 'vitest'

import { onCurrentSite } from './currentSite'

describe('onCurrentSite', () => {
  it('keeps the path after the area on the current site', () => {
    expect(onCurrentSite('/blog/noticias/x/', '/blog', 'https://www.digio.com.br/blog/')).toBe(
      'https://www.digio.com.br/blog/noticias/x/',
    )
  })

  it('leaves the path alone without an address or outside the area', () => {
    expect(onCurrentSite('/blog/noticias/x/', '/blog', null)).toBe('/blog/noticias/x/')
    expect(onCurrentSite('/blogroll', '/blog', 'https://a.example')).toBe('/blogroll')
  })
})
