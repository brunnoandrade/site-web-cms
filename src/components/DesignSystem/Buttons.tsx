'use client'

import { ArrowRight } from 'lucide-react'
import React, { useRef, useState } from 'react'

import { Section, type SectionTheme } from '@/components/Section'
import { buttonVariants } from '@/components/ui/buttonVariants'
import {
  buttonBackgrounds,
  buttonSizeInfo,
  buttonStates,
  buttonVariantInfo,
  sectionLabels,
  usageOf,
  variablesIn,
  type ButtonSize,
  type ButtonVariant,
} from '@/lib/designSystem/components'
import { cn } from '@/utilities/ui'

import { chromeText, hexOf, PageTitle, themeOf, type PageProps, type Selection } from './shared'
import { useForcedStates } from './useForcedStates'

type State = (typeof buttonStates)[number]

type SampleProps = {
  variant: ButtonVariant
  size: ButtonSize
  state: State
  background: SectionTheme
}

const forcedOf = (state: State) => {
  if (state.id === 'rest' || state.id === 'disabled') return undefined
  // A button being pressed is also under the pointer.
  return state.id === 'active' ? 'hover active' : state.id
}

const selectionOf = (
  { variant, size, state, background }: SampleProps,
  theme: Record<string, string>,
  element: HTMLElement,
  preset?: string | null,
): Selection => {
  const css = getComputedStyle(element)
  const classes = buttonVariants({ variant, size })
  const figma = preset === 'digio' ? buttonVariantInfo[variant].figmaDigio : undefined
  const border = parseFloat(css.borderTopWidth)
  const variables = variablesIn(classes).map(
    (name) => `${name}: ${theme[name] ?? 'padrão da base'}`,
  )

  return {
    id: `${variant}-${size}-${state.id}`,
    title: `${variant} · ${size} · ${state.label}`,
    preview: (
      <Section
        className="mb-3 flex justify-center rounded-md border border-black/10 p-4"
        spacing="none"
        theme={background}
      >
        <button
          aria-hidden
          className={cn(buttonVariants({ variant, size }), 'pointer-events-none font-sans')}
          data-force={forcedOf(state)}
          disabled={state.id === 'disabled'}
          tabIndex={-1}
          type="button"
        >
          {size === 'icon' ? <ArrowRight aria-hidden /> : 'Botão'}
        </button>
      </Section>
    ),
    rows: [
      { label: 'Uso', value: buttonVariantInfo[variant].usage },
      ...(figma ? [{ label: 'Nome no Figma', value: figma }] : []),
      { label: 'Código', value: `<Button variant="${variant}" size="${size}">` },
      {
        label: 'Medidas',
        value: [
          `altura ${parseFloat(css.height)}px`,
          `laterais ${parseFloat(css.paddingLeft)}px`,
          `cantos ${parseFloat(css.borderTopLeftRadius) > 999 ? 'pílula' : css.borderTopLeftRadius}`,
        ].join('\n'),
      },
      { label: 'Texto', value: `${css.fontSize} · peso ${css.fontWeight}` },
      {
        label: 'Cores neste estado',
        value: [
          `fundo ${hexOf(css.backgroundColor)}`,
          `texto ${hexOf(css.color)}`,
          ...(border > 0 ? [`borda ${border}px ${hexOf(css.borderTopColor)}`] : []),
          ...(css.opacity !== '1' ? [`opacidade ${css.opacity}`] : []),
        ].join('\n'),
      },
      ...(variables.length > 0 ? [{ label: 'Variáveis', value: variables.join('\n') }] : []),
      { label: 'Classes', value: classes },
    ],
  }
}

/** A static button: the transparent control on top selects it, so it never reacts to the mouse. */
const Sample: React.FC<
  SampleProps & {
    label: string
    selected: boolean
    onSelect: (element: HTMLElement) => void
  }
> = ({ variant, size, state, label, selected, onSelect }) => {
  const button = useRef<HTMLButtonElement>(null)

  return (
    <span
      className={cn(
        'relative inline-flex rounded-md p-2',
        selected && 'outline-2 outline-offset-0 outline-blue-500 outline-dashed',
      )}
    >
      <button
        aria-hidden
        className={cn(buttonVariants({ variant, size }), 'font-sans transition-none')}
        data-force={forcedOf(state)}
        disabled={state.id === 'disabled'}
        ref={button}
        tabIndex={-1}
        type="button"
      >
        {size === 'icon' ? <ArrowRight aria-hidden /> : 'Botão'}
      </button>
      <button
        aria-label={label}
        aria-pressed={selected}
        className="absolute inset-0 rounded-md"
        onClick={() => button.current && onSelect(button.current)}
        type="button"
      />
    </span>
  )
}

export const Buttons: React.FC<PageProps> = ({ preset, selected, onSelect }) => {
  const [background, setBackground] = useState<SectionTheme>('light')
  const theme = themeOf(preset)
  useForcedStates()

  const sample = (variant: ButtonVariant, size: ButtonSize, state: State, label: string) => {
    const props = { variant, size, state, background }
    return (
      <Sample
        {...props}
        label={label}
        onSelect={(element) => onSelect(selectionOf(props, theme, element, preset))}
        selected={selected === `${variant}-${size}-${state.id}`}
      />
    )
  }

  const usage = usageOf(preset)
  const variants = usage?.variants ?? (Object.keys(buttonVariantInfo) as ButtonVariant[])
  const sizes =
    usage?.sizes ??
    (Object.keys(buttonSizeInfo) as ButtonSize[]).filter((size) => buttonSizeInfo[size].sample)
  // Variant of the size samples: one the property uses.
  const sizeVariant = usage?.variants[0] ?? 'default'
  const heading = cn(chromeText, 'px-2 py-1 text-left text-[11px] font-semibold opacity-70')

  return (
    <>
      <PageTitle
        description="Variantes e estados no tamanho default. Clique em um botão para inspecionar."
        title="Botões"
      />
      <div
        aria-label="Fundo das amostras"
        className={cn(chromeText, 'mb-3 flex flex-wrap gap-1 text-xs')}
        role="group"
      >
        {buttonBackgrounds(preset).map((item) => (
          <button
            aria-pressed={background === item}
            className={cn(
              'rounded-md border px-2 py-1',
              background === item
                ? 'border-blue-600 bg-blue-50 text-blue-700'
                : 'border-neutral-300 bg-white',
            )}
            key={item}
            onClick={() => setBackground(item)}
            type="button"
          >
            {sectionLabels[item]}
          </button>
        ))}
      </div>

      <Section
        className="mb-8 overflow-x-auto rounded-lg border border-neutral-200 p-3"
        spacing="none"
        theme={background}
      >
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className={cn(heading, 'text-inherit')} scope="col">
                Variante
              </th>
              {buttonStates.map((state) => (
                <th className={cn(heading, 'text-inherit')} key={state.id} scope="col">
                  {state.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {variants.map((variant) => (
              <tr key={variant}>
                <th className="px-2 py-1 text-left font-mono text-xs font-normal" scope="row">
                  {variant}
                </th>
                {buttonStates.map((state) => (
                  <td className="py-1" key={state.id}>
                    {sample(variant, 'default', state, `Inspecionar ${variant}, ${state.label}`)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <PageTitle
        description={`Tamanhos na variante ${sizeVariant}. As medidas seguem a largura atual da tela.`}
        title="Tamanhos"
      />
      <Section
        className="flex flex-wrap items-end gap-4 rounded-lg border border-neutral-200 p-3"
        spacing="none"
        theme={background}
      >
        {sizes.map((size) => (
          <div className="flex flex-col items-center gap-1" key={size}>
            {sample(sizeVariant, size, buttonStates[0], `Inspecionar tamanho ${size}`)}
            <code className="text-[11px]">{buttonSizeInfo[size].label}</code>
          </div>
        ))}
      </Section>
    </>
  )
}
