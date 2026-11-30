/**
 * Content of the design system catalog (admin screen "Design System"). Only names and roles live
 * here: values are read in the browser from the rendered theme, so they cannot go stale.
 * catalog.test.ts fails when a color is added to globals.css or a theme and is not listed.
 */
import { themeStyle } from '../themes'

export type ColorToken = {
  /** CSS custom property. */
  name: string
  role?: string
  /** Tailwind classes that apply the token. */
  classes: string[]
}

export type ColorGroup = {
  id: 'palette' | 'brand' | 'semantic' | 'component'
  title: string
  description: string
  tokens: ColorToken[]
}

/** Base colors of `@theme` in globals.css; every theme may override them. */
const brandRoles: Record<string, string> = {
  '--color-navy-950': 'Escuro mais profundo',
  '--color-navy-900': 'Seções escuras e texto',
  '--color-navy-800': '',
  '--color-navy-700': 'Hover sobre o escuro',
  '--color-turquoise-400': 'Destaque em fundo escuro',
  '--color-turquoise-300': 'Hover do destaque',
  '--color-brand-blue': 'Links e foco',
  '--color-brand-blue-dark': '',
  '--color-coral-400': '',
  '--color-lilac-100': 'Fundo claro',
  '--color-lilac-50': 'Fundo claro suave',
  '--color-mist': '',
  '--color-ink-700': 'Texto secundário forte',
  '--color-ink-600': 'Texto de apoio',
}

/** Semantic colors of `:root` in globals.css (shadcn/ui names). */
const semanticRoles: Record<string, string> = {
  '--background': 'Fundo da página',
  '--foreground': 'Texto principal',
  '--card': 'Fundo de card',
  '--card-foreground': 'Texto em card',
  '--popover': 'Fundo de painel flutuante',
  '--popover-foreground': 'Texto em painel flutuante',
  '--primary': 'Ação principal',
  '--primary-foreground': 'Texto sobre a ação principal',
  '--secondary': 'Ação secundária',
  '--secondary-foreground': 'Texto sobre a ação secundária',
  '--muted': 'Fundo discreto',
  '--muted-foreground': 'Texto discreto',
  '--accent': 'Realce',
  '--accent-foreground': 'Texto sobre o realce',
  '--destructive': 'Ação destrutiva',
  '--destructive-foreground': 'Texto sobre a ação destrutiva',
  '--border': 'Bordas',
  '--input': 'Borda de campo',
  '--ring': 'Anel de foco',
  '--success': 'Sucesso',
  '--warning': 'Alerta',
  '--error': 'Erro',
}

/** Raw palette of a theme (e.g. the Digio design system), recognised by the shape of the name. */
const paletteName = /^--(?!color-)[a-z]+-(color\d+|gray)-\d{2,3}$/
const colorValue = /^(#|rgb|hsl|var\(--[a-z0-9-]*(color|gray)|color-mix\(|linear-gradient\()/

const utilities = (token: string) => [`bg-${token}`, `text-${token}`, `border-${token}`]

/** Color tokens of a property, grouped as the catalog shows them. Empty groups are omitted. */
export const colorGroups = (preset?: string | null): ColorGroup[] => {
  const theme = themeStyle(preset) as Record<string, string>
  const keys = Object.keys(theme)

  const groups: ColorGroup[] = [
    {
      id: 'palette',
      title: 'Paleta',
      description: 'Tons do design system desta propriedade. Os demais grupos apontam para eles.',
      tokens: keys.filter((name) => paletteName.test(name)).map((name) => ({ name, classes: [] })),
    },
    {
      id: 'brand',
      title: 'Cores base',
      description:
        'Nomes usados nas classes dos blocos. Os nomes são históricos: "navy" é a cor das seções escuras.',
      tokens: Object.entries(brandRoles).map(([name, role]) => ({
        name,
        role: role || undefined,
        classes: utilities(name.replace('--color-', '')),
      })),
    },
    {
      id: 'semantic',
      title: 'Cores semânticas',
      description: 'Cores pelo papel que cumprem na interface.',
      tokens: Object.entries(semanticRoles).map(([name, role]) => ({
        name,
        role,
        classes: utilities(name.replace('--', '')),
      })),
    },
    {
      id: 'component',
      title: 'Cores de componentes',
      description: 'Ajustes que este tema faz em componentes específicos.',
      tokens: keys
        .filter(
          (name) =>
            !paletteName.test(name) &&
            !(name in brandRoles) &&
            !(name in semanticRoles) &&
            colorValue.test(theme[name]),
        )
        .map((name) => ({ name, classes: [] })),
    },
  ]

  return groups.filter((group) => group.tokens.length > 0)
}

export type TypeStyle = {
  label: string
  usage: string
  /** Classes as the blocks write them. */
  className: string
  sample: string
  heading?: boolean
}

const digioType = (className: string, usage: string, sample: string): TypeStyle => ({
  label: className.replace('digio:', ''),
  className,
  usage,
  sample,
  heading: true,
})

const bodyType: TypeStyle[] = [
  {
    label: 'Texto grande',
    className: 'text-lg',
    usage: 'Escala da base',
    sample: 'Conta digital, cartão e empréstimos em um só aplicativo.',
  },
  {
    label: 'Texto corrido',
    className: 'text-base',
    usage: 'Escala da base',
    sample: 'Conta digital, cartão e empréstimos em um só aplicativo.',
  },
  {
    label: 'Texto pequeno',
    className: 'text-sm',
    usage: 'Escala da base',
    sample: 'Sujeito a análise de crédito.',
  },
]

/** Type scale of a property. Themes without their own styles use the shared base. */
export const typeStyles = (preset?: string | null): TypeStyle[] => {
  const titles: TypeStyle[] =
    preset === 'uber-conta'
      ? baseTitles
      : [
          digioType('digio:ds-display-3', 'Hero, banner, CTA final', 'Seu banco digital'),
          digioType('digio:ds-display-4', 'Título de seção', 'Conta, cartão e mais'),
          digioType('digio:ds-heading-2', 'Título de card largo', 'Cartão sem anuidade'),
          digioType('digio:ds-heading-3', 'Título de card', 'Pix na hora'),
          digioType('digio:ds-heading-4', 'Título de barra', 'Central de ajuda'),
        ]

  return [...titles, ...bodyType]
}

const baseTitles: TypeStyle[] = [
  {
    label: 'Título do hero',
    className: 'text-[2.5rem] leading-[1.05] font-semibold lg:text-display',
    usage: 'Hero',
    sample: 'Sua conta digital',
    heading: true,
  },
  {
    label: 'Título de seção',
    className: 'text-[2rem] leading-[1.1] font-semibold lg:text-title',
    usage: 'Abertura de cada seção',
    sample: 'Conta, cartão e mais',
    heading: true,
  },
]

export type RadiusToken = { label: string; className: string; variable: string; usage: string }

export const radii: RadiusToken[] = [
  { label: 'md', className: 'rounded-md', variable: '--radius-md', usage: 'Escala de cantos' },
  { label: 'lg', className: 'rounded-lg', variable: '--radius-lg', usage: 'Escala de cantos' },
  { label: 'xl', className: 'rounded-xl', variable: '--radius-xl', usage: 'Escala de cantos' },
  { label: '2xl', className: 'rounded-2xl', variable: '--radius-2xl', usage: 'Escala de cantos' },
  { label: '3xl', className: 'rounded-3xl', variable: '--radius-3xl', usage: 'Escala de cantos' },
  { label: 'card', className: 'rounded-card', variable: '--radius-card', usage: 'Cards' },
  {
    label: 'botão',
    className: 'rounded-[var(--button-radius,9999px)]',
    variable: '--button-radius',
    usage: 'Botões (sem a variável: pílula)',
  },
]
