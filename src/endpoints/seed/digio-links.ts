/**
 * Links of the new Digio home while the pages not rebuilt yet stay on the current site
 * (docs/digio-home-links.md). Addresses of the current site are absolute so they also work locally and in HML, where
 * the current site's pages do not exist. They only replace provisory links: an address typed by an
 * editor is never overwritten. Items without a destination are left as they are.
 */
const SITE = 'https://www.digio.com.br'
const page = (path: string) => `${SITE}/${path}`
const help = (topic = '') => page(topic ? `central-de-ajuda/${topic}` : 'central-de-ajuda/')

/**
 * UTMs exactly as the current site writes them (never invent campaign names here). Only the
 * contracting subdomains carry them: links to www.digio.com.br pages have none, because the pages'
 * forms read `utm_*` from the address and would take the click for a campaign.
 */
export const TRACKED = {
  /** Header button and loan card of the current home. */
  workerCreditHeader:
    'https://consignadoprivado.digio.com.br/?utm_source=site&utm_medium=botao-header&utm_campaign=consignado_privado',
  /** Crédito do Trabalhador banner of the current home. */
  workerCreditBanner:
    'https://credito-trabalhador.digio.com.br/?utm_source=site&utm_medium=redirect&utm_campaign=20260915-ct-web-banner',
}

/** Page of a question of the current help center. */
export const helpQuestion = (topic: string, question: string) => help(`${topic}/${question}`)

export const URLS = {
  // Destination of the items whose page on the current site is not known yet.
  home: page(''),
  help: help(),
  // Base of the search suggestions: same topic and question slugs as the current site.
  helpBase: page('central-de-ajuda'),
  card: page('digiocartao'),
  account: page('digioconta'),
  loans: page('emprestimo'),
  // Page of the new site (seed/digio-credit.ts): relative, so it works in every environment.
  workerCredit: '/credito-do-trabalhador/',
  // One page for INSS and public servants.
  consignado: page('consignado'),
  fgts: page('emprestimo/antecipar-saque-aniversario-fgts'),
  descontinho: page('descontinho'),
  dental: 'https://loja.odontoprev.com.br/parceiro/digio',
  about: page('conheca-o-digio'),
  financial: page('informacoes'),
  policies: page('politicas'),
  privacy: page('diretiva-de-privacidade'),
  blog: page('blog/'),
  securityPosts: page('blog/seguranca/'),
  loanPosts: page('blog/emprestimos/'),
  app: 'https://digio.onelink.me/E7Gt/59a9696e',
  whatsappWorkerCredit:
    'https://wa.me/551130038734?text=Ol%C3%A1%2C%20quero%20saber%20mais%20sobre%20o%20cr%C3%A9dito%20do%20trabalhador.',
  // Floating button (text sent on 2026-12-30).
  whatsappFloating: 'https://wa.link/ow60bt',
  whatsappFloatingMobile: 'https://wa.link/ydz05r',
  whatsappNegotiation:
    'https://api.whatsapp.com/send?phone=551130049899&text=Ol%C3%A1!%20Quero%20negociar%20meus%20d%C3%A9bitos',
  libras:
    'https://digio.plusoftomni.com.br/api/chatsite/site/-sS6GVED4PqimMTg0ieywf0jspVpt8upzw5hKV3FDvWWJKPQOUeVhQ==/client',
}

const SOCIALS: Record<string, string> = {
  instagram: 'https://www.instagram.com/meudigio/',
  tiktok: 'https://www.tiktok.com/@meudigio',
  x: 'https://twitter.com/meudigio',
  facebook: 'https://pt-br.facebook.com/meudigio/',
  linkedin: 'https://www.linkedin.com/company/digiobrasil/',
  youtube: 'https://www.youtube.com/channel/UCKNA3NI0z6PscBzFXDqAwfQ',
  spotify: 'https://open.spotify.com/playlist/4DwREqy4TUiDfKSWV1An9S',
}

/** Cards and shortcuts of the home, by title. */
const PRODUCTS: Record<string, string> = {
  Empréstimos: URLS.loans,
  'Cartão e Conta': URLS.card,
  'Baixar o app': URLS.app,
  'Crédito do Trabalhador': URLS.workerCredit,
  'Consignado INSS': URLS.consignado,
  'Consignado Público': URLS.consignado,
  'Cartão de crédito': URLS.card,
  'Cartão de Crédito': URLS.card,
  Consignados: URLS.consignado,
  'Conta digital': URLS.account,
  Descontinho: URLS.descontinho,
  'Plano odontológico': URLS.dental,
  'Plano Odonto': URLS.dental,
  // Text of the card is about public servants; confirm the MGM page.
  MGM: URLS.consignado,
  'Empréstimo pessoal': URLS.loans,
  'Antecipação do FGTS': URLS.fgts,
  // Card benefits of the carousel: no page of their own is known.
  'Teatro Bradesco': URLS.card,
  Cinemark: URLS.card,
  'Tag Veloe': URLS.card,
}

/** Mega menu items, by "menu > item". */
const MENU: Record<string, string> = {
  'Pra você > Crédito do Trabalhador': URLS.workerCredit,
  'Pra você > Consignado Público': URLS.consignado,
  'Pra você > Consignado INSS': URLS.consignado,
  'Pra você > Antecipação FGTS': URLS.fgts,
  'Pra você > Cartão de Crédito': URLS.card,
  'Pra você > Conta Digital': URLS.account,
  'Simule > Crédito do Trabalhador': TRACKED.workerCreditHeader,
  'Simule > Consignado INSS': URLS.consignado,
  'Simule > Consignado Público': URLS.consignado,
  'Simule > Antecipação FGTS': URLS.fgts,
  'Aprenda > Crédito do Trabalhador': URLS.loanPosts,
  'Aprenda > Consignado Público': URLS.loanPosts,
  'Aprenda > Consignado INSS': URLS.loanPosts,
  'Aprenda > Antecipação FGTS': URLS.loanPosts,
  'Aprenda > Cartão de Crédito': help('cartao-digio'),
  'Aprenda > Conta Digital': help('conta-digio'),
  'Segurança > Fraude Pix': page('blog/seguranca/golpe-com-pix/'),
  'Segurança > Compra não reconhecida': help('nao-reconheco-uma-compra'),
  'Segurança > Golpe consignado': page('blog/seguranca/golpes-credito-consignado/'),
  'Segurança > Celular roubado': help(),
  'Ajuda > Minha Conta': help('conta-digio'),
  'Ajuda > Meu Cartão': help('cartao-digio'),
  'Ajuda > Meus Empréstimos': help(),
  'Ajuda > Seguros e Assistências': help(),
  'Institucional > Digio': URLS.about,
  'Institucional > Financeiro': URLS.financial,
  'Institucional > Regulatório': URLS.policies,
  'Institucional > Privacidade e LGPD': URLS.privacy,
  'Pra você > Seguro Prestamista': URLS.home,
  'Pra você > Assistências': URLS.home,
  'Aprenda > Seguro Prestamista': URLS.home,
  'Aprenda > Assistências': URLS.home,
  'Institucional > Acessibilidade': URLS.home,
  'Institucional > Mapa do Site': URLS.home,
}

/** Button at the end of a mega menu, by menu. */
const MENU_FOOTER: Record<string, string> = {
  Aprenda: URLS.blog,
  Segurança: URLS.securityPosts,
  Ajuda: URLS.securityPosts,
}

const FOOTER: Record<string, string> = {
  'Crédito do Trabalhador': URLS.workerCredit,
  'Consignado INSS': URLS.consignado,
  'Consignado Público': URLS.consignado,
  'Antecipação FGTS': URLS.fgts,
  'Cartão de Crédito': URLS.card,
  'Conta Digital': URLS.account,
  'Central de Segurança': URLS.securityPosts,
  Digio: URLS.about,
  Blog: URLS.blog,
  Ajuda: help(),
  Regulatório: URLS.policies,
  'Privacidade e LGPD': URLS.privacy,
  'Seguro Prestamista': URLS.home,
  Assistências: URLS.home,
  Acessibilidade: URLS.home,
  'Mapa do site': URLS.home,
}

const SERVICES: Record<string, string> = {
  'Atendimento em Libras': URLS.libras,
  'Chat app': URLS.app,
  'Canal de negociações': URLS.whatsappNegotiation,
}

/**
 * Placeholders of the initial load, relative paths that only exist on the current site and addresses
 * of the current site whose page already exists in the new one.
 */
const PROVISORY = new Set([
  '/',
  '#',
  'https://wa.me/',
  '/blog/',
  '/central-de-ajuda/',
  page('credito-do-trabalhador'),
])

export const isProvisory = (url: unknown) =>
  typeof url === 'string' &&
  (PROVISORY.has(url) ||
    /^https:\/\/www\.(instagram|tiktok|x|facebook|linkedin|youtube|spotify)\.com\/$/.test(url))

type Doc = Record<string, any> // eslint-disable-line @typescript-eslint/no-explicit-any

const text = (value: unknown) =>
  String(value ?? '')
    .replace(/\s+/g, ' ')
    .trim()

/** Sets `holder[field]` when it is still provisory and there is a destination. */
const fill = (holder: Doc | null | undefined, url: string | undefined, field = 'url') => {
  if (holder && url && isProvisory(holder[field])) holder[field] = url
}

/** Copy of the home (hero and blocks) with the destinations filled in. */
export const withHomeLinks = <T extends Doc>(home: T): T => {
  const doc: Doc = structuredClone(home)
  const heroByLabel: Record<string, string> = { 'Abrir conta': URLS.account }
  for (const row of doc.hero?.links ?? []) fill(row.link, heroByLabel[text(row.link?.label)])

  for (const block of doc.layout ?? []) {
    switch (block.blockType) {
      case 'quickLinks':
        for (const item of block.items ?? []) fill(item.link, PRODUCTS[text(item.label)])
        break
      case 'showcase':
        for (const item of block.items ?? []) {
          const title = text(item.title)
          fill(
            item.link,
            title === 'Crédito do Trabalhador' ? TRACKED.workerCreditHeader : PRODUCTS[title],
          )
        }
        break
      case 'carousel':
        for (const item of block.items ?? []) fill(item.link, PRODUCTS[text(item.title)])
        break
      case 'videoSteps':
        fill(block.link, URLS.whatsappWorkerCredit)
        break
      case 'appPromo':
      case 'spotlight':
      case 'finalCta':
        fill(block.link, URLS.app)
        break
      case 'archive':
        fill(block.moreLink, URLS.blog)
        break
      case 'faqTabs':
        fill(block.moreLink, help())
        break
    }
  }
  return doc as T
}

/** Copy of the header with the destinations filled in. */
export const withHeaderLinks = <T extends Doc>(header: T): T => {
  const doc: Doc = structuredClone(header)
  fill(doc.cta, TRACKED.workerCreditHeader)
  fill(doc.promo?.link, URLS.fgts)
  for (const { mega } of doc.navItems ?? []) {
    if (!mega) continue
    const menu = text(mega.label)
    for (const category of mega.categories ?? [])
      for (const item of category.items ?? [])
        fill(item.link, MENU[`${menu} > ${text(item.link?.label)}`])
    fill(mega.footerLink, MENU_FOOTER[menu])
  }
  return doc as T
}

/** Copy of the footer with the destinations filled in. */
export const withFooterLinks = <T extends Doc>(footer: T): T => {
  const doc: Doc = structuredClone(footer)
  for (const social of doc.socials ?? []) fill(social, SOCIALS[social.network])
  for (const column of doc.columns ?? [])
    for (const row of column.links ?? []) fill(row.link, FOOTER[text(row.link?.label)])
  for (const group of doc.serviceGroups ?? [])
    for (const item of group.items ?? []) fill(item, SERVICES[text(group.title)], 'linkUrl')
  return doc as T
}
