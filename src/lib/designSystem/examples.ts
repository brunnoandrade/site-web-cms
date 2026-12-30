/**
 * Examples of the catalog: only what the property uses today. One group per component of its
 * published pages (header, hero, blocks and footer) and the help center, with the published
 * content. The screens do not say where the content comes from.
 */
import type { Page } from '@/payload-types'

type Block = Page['layout'][number]
type BlockType = Block['blockType']
type Hero = Page['hero']

/** What an example needs from a published page. */
export type ExamplePage = Pick<Page, 'id' | 'slug' | 'hero' | 'layout'>

export type Sample = {
  /** Last segment of the sample's address, or a path of the site (starting with "/"). */
  id: string
  label: string
}

export type SampleGroup = { id: string; label: string; usage?: string; samples: Sample[] }

/** Names the editor sees in the admin and, for the blocks in use on the Digio home, what they show. */
export const blockInfo: Record<BlockType, { label: string; usage?: string }> = {
  quickLinks: {
    label: 'Barra de atalhos',
    usage: 'Painel sobre o hero no computador; grade 2×2 no celular. Pode ter busca.',
  },
  loanSimulator: {
    label: 'Simulador de crédito',
    usage:
      'Cartão sobre o canto do hero no computador; faixa sob o hero no celular. Calcula o valor.',
  },
  showcase: {
    label: 'Cards de destaque',
    usage: 'Um card largo e cards altos; a partir do terceiro rola com setas.',
  },
  videoSteps: { label: 'Vídeo com passos', usage: 'Selo, título, passos, botão e vídeo.' },
  carousel: {
    label: 'Carrossel de cards',
    usage: 'Cards altos com imagem de fundo, ícone e botão; setas no computador.',
  },
  appPromo: {
    label: 'App (foto e benefícios)',
    usage: 'Foto, avatares, título, benefícios com ícone e botão.',
  },
  spotlight: {
    label: 'Banner de destaque',
    usage: 'Faixa com brilho, imagem central, título, texto e botão.',
  },
  archive: { label: 'Posts do blog', usage: 'Os posts do blog da propriedade.' },
  faqTabs: { label: 'Perguntas em abas', usage: 'Abas em pílula ou fichário e acordeão.' },
  finalCta: {
    label: 'Chamada final',
    usage: 'Título, texto e botão sobre degradê, ligada ao rodapé.',
  },
  benefits: {
    label: 'Vantagens e condições',
    usage: 'Cards com ícone em fileira ou em grade.',
  },
  intro: { label: 'Texto com foto larga', usage: 'Título e texto em duas colunas e foto abaixo.' },
  stepsPanel: { label: 'Passos numerados', usage: 'Lista numerada e imagem do passo aberto.' },
  photoBanner: {
    label: 'Foto com atendimento',
    usage: 'Foto na largura toda, título, destaques e botão.',
  },
  mediaTabs: { label: 'Imagem e texto (abas)', usage: 'Imagem ao lado do texto, com ou sem abas.' },
  support: { label: 'Canais de atendimento', usage: 'Chamada e um cartão por canal.' },
  callout: { label: 'Aviso com link', usage: 'Faixa com ícone, pergunta e link.' },
  cards: { label: 'Cards' },
  faq: { label: 'Perguntas frequentes' },
  testimonials: { label: 'Depoimentos' },
  mediaBlock: { label: 'Mídia' },
  steps: { label: 'Passo a passo' },
  imageContent: { label: 'Imagem com texto' },
  partner: { label: 'Apresentação com vídeo' },
  story: { label: 'Foto com destaques' },
  timeline: { label: 'Linha do tempo' },
  contacts: { label: 'Contatos' },
  documents: { label: 'Lista de documentos' },
}

/** Names of the block styles ("Estilo" field) that can tell two examples of a block apart. */
const styleNames: Record<string, string> = {
  benefits: 'Benefícios',
  cards: 'Cards',
  carousel: 'Carrossel',
  editorial: 'Editorial',
  icon: 'Ícone com seta',
  product: 'Produto',
  shortcut: 'Atalhos',
}

/** Addresses of the help center pages shown as examples. */
export type HelpPaths = {
  index: string
  /** Topic-based help center. */
  topic?: string
  question?: string
  /** Flat help center. */
  category?: string
  search?: string
}

type Args = {
  /** Published pages, the home first: it sets the order of the groups. */
  pages: ExamplePage[]
  /** Layout of the menu: the Digio header has a second look on pages without a dark hero. */
  layout?: string | null
  help?: HelpPaths | null
}

/**
 * Addresses of samples made from a page: "own-<page slug>-<block type>-<n>" (the n-th block of that
 * type on the page) or "own-<page slug>-hero". Nothing in them depends on the database (ids), so
 * the pictures of the catalog (public/brand/design-system, committed) keep matching on any machine
 * and environment, and they survive a block being moved on the page.
 */
const own = 'own-'

/** The part of a sample address that names the page: its slug (the id of a page without one). */
const pageKey = (page: Pick<ExamplePage, 'id' | 'slug'>) => page.slug || String(page.id)

const sectionNames: Record<string, string> = {
  light: 'fundo branco',
  lilac: 'fundo claro',
  navy: 'fundo escuro',
  blue: 'fundo azul',
}

const heroNames: Record<string, string> = {
  brand: 'Fundo escuro',
  cover: 'Imagem de capa',
  fullscreen: 'Tela cheia com vídeo',
}

/** What makes two uses of a block look different. */
const lookOf = (block: Block) => ({
  style: 'variant' in block ? (block.variant ?? '') : '',
  theme: 'theme' in block ? (block.theme ?? '') : '',
})

const blockGroups = (pages: ExamplePage[]): SampleGroup[] => {
  const found = new Map<BlockType, Map<string, { id: string; style: string; theme: string }>>()

  for (const page of pages) {
    const seen = new Map<BlockType, number>()
    for (const block of page.layout) {
      const nth = seen.get(block.blockType) ?? 0
      seen.set(block.blockType, nth + 1)

      const looks = found.get(block.blockType) ?? new Map()
      found.set(block.blockType, looks)
      const look = lookOf(block)
      const key = `${look.style}|${look.theme}`
      // One variant for each different look, from the first page that uses it.
      if (!looks.has(key)) {
        looks.set(key, { id: `${own}${pageKey(page)}-${block.blockType}-${nth}`, ...look })
      }
    }
  }

  return [...found].map(([type, looks]) => {
    const variants = [...looks.values()]
    return {
      id: type,
      ...blockInfo[type],
      samples: variants.map(({ id, style, theme }) => {
        const name = styleNames[style] ?? 'Padrão'
        // The background is named only when it is what tells two variants apart.
        const repeated = variants.filter((variant) => variant.style === style).length > 1
        return { id, label: repeated ? `${name} · ${sectionNames[theme] ?? theme}` : name }
      }),
    }
  })
}

const heroLook = (hero: Hero) =>
  [
    heroNames[hero.type] ?? hero.type,
    // Size and text color are choices of the cover hero only.
    ...(hero.type === 'cover' && hero.size === 'half' ? ['meia altura'] : []),
    ...(hero.type === 'cover' && hero.tone === 'onLight' ? ['texto preto'] : []),
    ...(hero.type === 'cover' && hero.searchPlaceholder ? ['com busca'] : []),
    ...(hero.type === 'cover' && hero.logo ? ['com logo'] : []),
  ].join(', ')

const heroGroup = (pages: ExamplePage[]): SampleGroup[] => {
  const looks = new Map<string, string>()
  for (const page of pages) {
    if (!page.hero.type || page.hero.type === 'none') continue
    const look = heroLook(page.hero)
    if (!looks.has(look)) looks.set(look, `${own}${pageKey(page)}-hero`)
  }
  if (looks.size === 0) return []

  return [
    {
      id: 'hero',
      label: 'Hero',
      usage: 'Abertura da página.',
      samples: [...looks].map(([label, id]) => ({ id, label })),
    },
  ]
}

const helpSamples = (help: HelpPaths): Sample[] =>
  (
    [
      ['Início', help.index],
      ['Tema', help.topic],
      ['Categoria', help.category],
      ['Pergunta', help.question],
      ['Busca', help.search],
    ] as const
  ).flatMap(([label, id]) => (id ? [{ id, label }] : []))

/** Catalog groups of a property, from the header to the help center. */
export const exampleGroups = ({ pages, layout, help }: Args): SampleGroup[] => {
  const header: SampleGroup = {
    id: 'header',
    label: 'Cabeçalho',
    usage: 'Menu, mega menu e botão de destaque.',
    samples:
      layout === 'digio'
        ? [
            { id: 'header-hero', label: 'Sobre o hero' },
            { id: 'header', label: 'Páginas sem hero' },
          ]
        : [{ id: 'header', label: 'Padrão' }],
  }
  const footer: SampleGroup = {
    id: 'footer',
    label: 'Rodapé',
    usage: 'Redes, colunas, canais e textos legais.',
    samples: [{ id: 'footer', label: 'Padrão' }],
  }
  const helpCenter: SampleGroup[] = help
    ? [
        {
          id: 'help',
          label: 'Central de ajuda (FAQ)',
          usage: 'Busca, temas e perguntas, cada pergunta com a sua página.',
          samples: helpSamples(help),
        },
      ]
    : []

  return [header, ...heroGroup(pages), ...blockGroups(pages), footer, ...helpCenter]
}

export type OwnContent = { kind: 'hero'; hero: Hero } | { kind: 'block'; block: Block }

/** Content of a sample made from a page; null for an unknown address. */
export const ownContent = (pages: ExamplePage[], address: string): OwnContent | null => {
  const find = (key: string) => pages.find((item) => pageKey(item) === key)

  const hero = /^own-(.+)-hero$/.exec(address)
  if (hero) {
    const page = find(hero[1])
    return page ? { kind: 'hero', hero: page.hero } : null
  }

  const match = /^own-(.+)-([A-Za-z]+)-(\d+)$/.exec(address)
  const page = match && find(match[1])
  if (!match || !page) return null
  const block = page.layout.filter((item) => item.blockType === match[2])[Number(match[3])]
  return block ? { kind: 'block', block } : null
}

/** Icons chosen in any of the documents (`icon`, `iconName` and `buttonIcon` fields). */
export const usedIcons = (...documents: unknown[]): string[] => {
  const found = new Set<string>()
  const walk = (value: unknown) => {
    if (!value || typeof value !== 'object') return
    for (const [key, child] of Object.entries(value)) {
      if (/^(icon|iconName|buttonIcon)$/.test(key) && typeof child === 'string') found.add(child)
      else walk(child)
    }
  }
  documents.forEach(walk)
  return [...found]
}

/**
 * A block taken from the first published page that uses it, for the pictures of the admin:
 * "block-<type>" (the "add block" drawer) or "style-<type>-<style>" (the style picker).
 */
export const anyBlockContent = (
  pages: Pick<Page, 'hero' | 'layout'>[],
  address: string,
): OwnContent | null => {
  const match = /^(?:block-(\w+)|style-(\w+)-(\w+))$/.exec(address)
  if (!match) return null
  const [, type, styledType, style] = match
  for (const page of pages) {
    const block = page.layout.find((item) =>
      type
        ? item.blockType === type
        : item.blockType === styledType && 'variant' in item && item.variant === style,
    )
    if (block) return { kind: 'block', block }
  }
  return null
}
