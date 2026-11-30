'use client'

import React, { useEffect, useRef, useState } from 'react'

import { colorGroups, type ColorToken } from '@/lib/designSystem/catalog'
import { contrastLevel, contrastRatio, parseColor, toHex, type RGB } from '@/lib/designSystem/color'
import { cn } from '@/utilities/ui'

import { chromeText, originOf, PageTitle, themeOf, type PageProps, type Selection } from './shared'

const white: RGB = { r: 255, g: 255, b: 255, a: 1 }
const black: RGB = { r: 0, g: 0, b: 0, a: 1 }

const rgbText = ({ r, g, b, a }: RGB) =>
  a < 1 ? `rgba(${r}, ${g}, ${b}, ${Number(a.toFixed(2))})` : `rgb(${r}, ${g}, ${b})`

const contrastText = (color: RGB) =>
  [['Sobre branco', white] as const, ['Sobre preto', black] as const]
    .map(([label, against]) => {
      const ratio = contrastRatio(color, against)
      return `${label}: ${ratio.toFixed(2)}:1 · ${contrastLevel(ratio)}`
    })
    .join('\n')

const selectionOf = (
  token: ColorToken,
  theme: Record<string, string>,
  element: HTMLElement,
): Selection => {
  const style = getComputedStyle(element)
  const color = parseColor(style.backgroundColor)
  // Variables that come only from globals.css are not in the theme object.
  const definition = theme[token.name] || style.getPropertyValue(token.name).trim()
  const visible = color && color.a > 0

  return {
    id: token.name,
    title: token.role,
    preview: (
      <div
        className="mb-3 h-16 rounded-md border border-black/10"
        style={{ background: `var(${token.name})` }}
      />
    ),
    rows: [
      { label: 'Variável', value: token.name },
      ...(visible
        ? [
            { label: 'Hex', value: toHex(color) },
            { label: 'RGB', value: rgbText(color) },
          ]
        : []),
      { label: 'Definição', value: definition || 'não definida' },
      ...(token.classes.length > 0 ? [{ label: 'Classes', value: token.classes.join(' ') }] : []),
      {
        label: 'Origem',
        value:
          originOf(theme, token.name) === 'tema'
            ? 'Definida pelo tema'
            : 'Padrão da base compartilhada',
      },
      ...(visible && color.a === 1
        ? [{ label: 'Contraste (WCAG)', value: contrastText(color) }]
        : []),
    ],
  }
}

const Swatch: React.FC<{
  token: ColorToken
  selected: boolean
  onSelect: (element: HTMLElement) => void
}> = ({ token, selected, onSelect }) => {
  const chip = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState('')

  useEffect(() => {
    const element = chip.current
    if (!element) return
    const style = getComputedStyle(element)
    const color = parseColor(style.backgroundColor)
    const gradient = style.backgroundImage !== 'none'
    const defined = style.getPropertyValue(token.name).trim() !== ''
    setValue(!defined ? 'não definida' : gradient ? 'gradiente' : color ? toHex(color) : '')
  }, [token.name])

  return (
    <button
      aria-pressed={selected}
      className={cn(
        chromeText,
        'flex flex-col overflow-hidden rounded-lg border bg-white text-left',
        selected ? 'border-blue-600 ring-2 ring-blue-600' : 'border-neutral-200',
      )}
      onClick={() => chip.current && onSelect(chip.current)}
      type="button"
    >
      <span
        className="block h-16 w-full border-b border-black/5"
        ref={chip}
        style={{ background: `var(${token.name})` }}
      />
      <span className="block w-full px-2 py-1.5">
        <span className="block truncate text-xs font-semibold" title={token.name}>
          {token.name.replace(/^--(color-)?/, '')}
        </span>
        <span className="block font-mono text-[11px] text-neutral-500">{value || ' '}</span>
      </span>
    </button>
  )
}

export const Colors: React.FC<PageProps> = ({ preset, selected, onSelect }) => {
  const theme = themeOf(preset)

  return colorGroups(preset).map((group) => (
    <section className="mb-8" key={group.id}>
      <PageTitle description={group.description} title={group.title} />
      <div className="grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] gap-3">
        {group.tokens.map((token) => (
          <Swatch
            key={token.name}
            onSelect={(element) => onSelect(selectionOf(token, theme, element))}
            selected={selected === token.name}
            token={token}
          />
        ))}
      </div>
    </section>
  ))
}
