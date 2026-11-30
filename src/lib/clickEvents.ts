/**
 * Click events of the Digio site, in the format of the current site, so the tags of its GTM
 * container keep working (docs/digio-home-links.md):
 * `{ event: 'eventTracking', category, action, label }`.
 */

export type ClickEvent = {
  event: 'eventTracking'
  category: string
  action: string
  label: string
}

/** Where the click happened. */
export type ClickZone = 'menu' | 'footer' | 'page'

/** Category of a page: "/" is "digio-home", "/digioconta" is "digio-conta" (current rule). */
export const pageCategory = (pathname: string): string => {
  if (pathname === '/') return 'digio-home'
  const path = pathname.replaceAll('/', '')
  return `digio-${pathname.includes('digio') ? path.replace('digio', '') : path}`
}

/** "Veja todas as postagens" -> "veja-todas-as-postagens" (no accents, as the current site). */
export const eventLabel = (text: string): string =>
  text
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replaceAll(' ', '-')

export const clickEvent = (input: {
  zone: ClickZone
  pathname: string
  text: string
  action?: string | null
}): ClickEvent | null => {
  const label = eventLabel(input.text)
  if (!label) return null
  const category =
    input.zone === 'page' ? pageCategory(input.pathname) : (`digio-${input.zone}` as const)
  return { event: 'eventTracking', category, action: input.action || 'clique', label }
}

/**
 * Element ids that GTM triggers of the current site wait for. The id is lent to the clicked
 * element only during the click: left on the page, a GTM script restyles `#btn_fgts_header`.
 */
export const gtmClickId = (input: {
  slot?: string | null
  action?: string | null
  href?: string | null
  narrow: boolean
}): string | null => {
  const { slot, action, href, narrow } = input
  if (!href) return null
  if (slot === 'header-cta' && href.includes('//consignadoprivado.digio.com.br')) {
    return narrow ? 'btn_fgts_header_mobile' : 'btn_fgts_header'
  }
  // Ids of the Crédito do Trabalhador and INSS banners of the current home.
  if (action === 'banner' && href.includes('//credito-trabalhador.digio.com.br')) {
    return 'banner-item-3'
  }
  if (action === 'card' && /\/consignado\/?(\?|$)/.test(href)) return 'banner-item-5'
  return null
}
