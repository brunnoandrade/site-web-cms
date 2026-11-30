import { LoaderCircle } from 'lucide-react'
import React from 'react'

import { parseColor, toHex } from '@/lib/designSystem/color'
import { themeStyle } from '@/lib/themes'
import { cn } from '@/utilities/ui'

// The catalog's own frame is neutral and the same for every theme: only the samples take it.
export const chromeFont = { fontFamily: 'ui-sans-serif, system-ui, sans-serif' }
export const chromeText = 'font-normal text-neutral-900'

export type Origin = 'tema' | 'base'

/** What the "Inspecionar" panel shows about the selected sample. */
export type Selection = {
  id: string
  title?: string
  preview?: React.ReactNode
  rows: { label: string; value: string }[]
}

export type PageProps = {
  preset?: string | null
  /** Icons chosen in the property's content. */
  icons: string[]
  selected?: string
  onSelect: (selection: Selection) => void
}

export const themeOf = (preset?: string | null) => themeStyle(preset) as Record<string, string>

export const originOf = (theme: Record<string, string>, variable: string): Origin =>
  variable in theme ? 'tema' : 'base'

/** A computed color as hex; the browser's own text when it is not a plain color. */
export const hexOf = (value: string): string => {
  const color = parseColor(value)
  if (!color) return value
  return color.a === 0 ? 'transparente' : toHex(color)
}

export const PageTitle: React.FC<{ title: string; description?: string }> = ({
  title,
  description,
}) => (
  <header className={cn(chromeText, 'mb-3')}>
    <p aria-level={2} className="text-base font-semibold" role="heading">
      {title}
    </p>
    {description && <p className="text-xs text-neutral-500">{description}</p>}
  </header>
)

/** Spinner over whatever is still loading; the parent needs a position. */
export const Loading: React.FC<{ label?: string; className?: string }> = ({ label, className }) => (
  <div
    className={cn(
      chromeText,
      'pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2',
      className,
    )}
    role={label ? 'status' : undefined}
  >
    <LoaderCircle aria-hidden className="size-6 animate-spin text-blue-600" />
    {label && <span className="text-xs text-neutral-500">{label}</span>}
  </div>
)
