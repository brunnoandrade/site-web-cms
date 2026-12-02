/**
 * Element ids and classes that the tags of the current Uber Conta GTM container (`GTM-PFPD9ZJ`)
 * wait for (docs/uber-conta-eventos-ga.md).
 *
 * That container sends no event by name: each tag listens to a click and decides by the element
 * (id, class, text, link) and by the page path. The current site (Nuxt) has those ids in its HTML;
 * the shared blocks of this platform do not, so `UberClickIds` lends them during the click, from
 * the position of the element on the page (anchor of the block, order of the item).
 *
 * The header is only the Uber Conta's, so its ids (`header-logo`, `header-button`, `menu-N`,
 * `mobile-menu-N`) are fixed in `layouts/uber-conta/Header.client.tsx`, not lent here.
 */

/** Where the click happened. */
export type UberZone = 'footer' | 'hero' | 'page'

export type UberClickInput = {
  /** Path of the page, with or without the trailing slash. */
  pathname: string
  zone: UberZone
  /** Anchor id of the block that holds the element (`contratar`, `ajuda`, `blog`, …). */
  section: string
  kind: 'link' | 'summary' | 'input'
  /** `href` attribute (empty for a summary or an input). */
  href: string
  /** Visible text of the element (empty for a logo or a badge: its name is an `aria-label`). */
  text: string
  /** Position of the element among its siblings of the section, from 0 (see `UberClickIds`). */
  index: number
  /** The link is inside a `<details>` (dropdown). */
  insideDetails?: boolean
}

export type UberClickTarget = { id?: string; className?: string }

/**
 * The GTM tags of "Informações financeiras" wait for `documents-item-button-76` to `-86`. The
 * current site has been serving `-109` to `-119` for a while (the Strapi ids moved), so those 11
 * events no longer fire there; the first document is 76 here.
 */
export const FIRST_DOCUMENT_ID = 76

const clean = (path: string) => path.replace(/\/+$/, '') || '/'

/** `?slug=pix` of `/central-de-ajuda/categorias?slug=pix`. */
const categorySlug = (href: string): string | null =>
  /^\/central-de-ajuda\/categorias\/?\?(?:.*&)?slug=([^&#]+)/.exec(href)?.[1] ?? null

export const uberClickTarget = (input: UberClickInput): UberClickTarget | null => {
  const { zone, section, kind, href, text, index } = input
  const path = clean(input.pathname)

  if (zone === 'footer') {
    if (kind !== 'link' || href.startsWith('#')) return null
    if (text) return { className: 'nav-link link' }
    // Store badges: an image, no text.
    return /apps\.apple\.com|play\.google\.com/.test(href) ? { className: 'nav-link' } : null
  }

  if (zone === 'hero') return kind === 'link' && index === 0 ? { id: 'hero-button' } : null

  if (path === '/central-de-ajuda') {
    if (kind === 'input') return { id: 'search' }
    const category = kind === 'link' ? categorySlug(href) : null
    if (category) return { id: `category-link-${category}` }
    if (kind === 'link' && /^ir para o app/i.test(text)) return { id: 'divider-button-3' }
  }

  if (path === '/sobre' && kind === 'link') {
    if (section === 'parceria' && index === 0) return { id: 'partner-button' }
    if (section === 'contato' && index === 0) return { id: 'talk-button' }
    if (/^https?:\/\/(www\.)?digio\.com\.br/.test(href)) return { id: 'divider-button-7' }
  }

  if (section === 'documentos') {
    if (kind === 'summary') return { id: 'documents-dropdown-button' }
    if (kind === 'link') return { id: `documents-item-button-${FIRST_DOCUMENT_ID + index}` }
  }

  if (kind === 'summary') return section === 'ajuda' ? { id: `faq-item-${index}` } : null
  if (kind !== 'link') return null

  switch (section) {
    case 'contratar':
      return { id: 'acquire-button' }
    case 'aumente':
      return { id: 'increase-button' }
    case 'blog':
      // The cards of the posts are `/blog/<slug>`; the button goes to the blog.
      return /^\/blog\/[^/]/.test(href) ? null : { id: 'blog-button' }
    case 'ajuda':
      return { id: 'faq-button' }
    case 'relacionadas':
      return index === 0 ? { id: 'related-button' } : null
    case 'atalhos':
      return { id: `shortcut-item-${index + 1}` }
    case 'emprestimo':
      return { id: `lending-item-${index + 1}` }
    case 'solucoes':
      return href.startsWith('#')
        ? { id: 'solutions-button' }
        : { id: `solution-item-${index + 1}` }
    default:
      return null
  }
}
