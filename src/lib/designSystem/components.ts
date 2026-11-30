/**
 * Components of the catalog. The lists are `Record`s of the component's own types, so the type
 * check fails when a button variant, size or section background is added and not listed here.
 */
import type { VariantProps } from 'class-variance-authority'

import type { SectionTheme } from '@/components/Section'
import type { buttonVariants } from '@/components/ui/buttonVariants'
import type { ThemePreset } from '@/lib/themes'

type ButtonProps = VariantProps<typeof buttonVariants>
export type ButtonVariant = NonNullable<ButtonProps['variant']>
export type ButtonSize = NonNullable<ButtonProps['size']>

export const buttonVariantInfo: Record<ButtonVariant, { usage: string; figmaDigio?: string }> = {
  default: { usage: 'Botão principal em fundo claro', figmaDigio: 'Default' },
  accent: { usage: 'Destaque (ex.: "Abrir conta" no cabeçalho)', figmaDigio: 'Default' },
  inverse: { usage: 'Fundos escuros' },
  secondary: { usage: 'Ação secundária' },
  outline: {
    usage: 'Usa a cor do texto da seção: serve em fundo claro e escuro',
    figmaDigio: 'Tertiary',
  },
  ghost: { usage: 'Sem fundo nem borda' },
  link: { usage: 'Aparência de link' },
  destructive: { usage: 'Ação destrutiva' },
}

/** `clear` only removes the dimensions, so it has no sample. */
export const buttonSizeInfo: Record<ButtonSize, { label: string; sample: boolean }> = {
  sm: { label: 'sm', sample: true },
  default: { label: 'default', sample: true },
  lg: { label: 'lg', sample: true },
  icon: { label: 'icon', sample: true },
  clear: { label: 'clear', sample: false },
}

export const buttonStates = [
  { id: 'rest', label: 'Padrão' },
  { id: 'hover', label: 'Hover' },
  { id: 'active', label: 'Pressionado' },
  { id: 'focus-visible', label: 'Foco' },
  { id: 'disabled', label: 'Desativado' },
] as const

/** Names the editor sees in the "Fundo da seção" field (src/fields/sectionTheme.ts). */
export const sectionLabels: Record<SectionTheme, string> = {
  light: 'Branco',
  lilac: 'Lilás claro',
  navy: 'Azul-marinho',
  blue: 'Azul',
}

export const sectionOrder = Object.keys(sectionLabels) as SectionTheme[]

/** Theme variables a list of classes reads, e.g. `--button-radius`. */
export const variablesIn = (classes: string): string[] => [
  ...new Set(
    [...classes.matchAll(/var\((--(?:button|section)-[a-z-]+)/g)].map((match) => match[1]),
  ),
]

/**
 * What the pages of a property use today: its catalog shows only this. Digio: the buttons of the
 * header, the home and its blocks. Without an entry, everything is shown.
 */
export const inUse: Partial<
  Record<
    ThemePreset,
    {
      variants: ButtonVariant[]
      sizes: ButtonSize[]
      /** The examples come from the home alone, not from every published page. */
      homeOnly: boolean
    }
  >
> = {
  digio: {
    variants: ['accent', 'outline', 'inverse', 'secondary'],
    sizes: ['sm', 'default', 'lg'],
    homeOnly: true,
  },
}

/** Section backgrounds offered behind the button samples when the property uses few of them. */
export const buttonBackgrounds = (preset?: string | null): SectionTheme[] =>
  inUse[preset as ThemePreset] ? ['light', 'lilac', 'navy'] : sectionOrder

export const usageOf = (preset?: string | null) => inUse[preset as ThemePreset]
