'use client'

import React, { useState } from 'react'

import { cn } from '@/utilities/ui'

/** Links do nothing here: following one would leave the preview of the header or footer. */
const stayHere = (event: React.MouseEvent) => {
  if ((event.target as HTMLElement).closest('a[href]')) event.preventDefault()
}

type Props = {
  children: React.ReactNode
  part: 'header' | 'footer'
  /** The header has a second look on pages with a dark hero (Digio): lets the editor switch. */
  heroToggle?: boolean
}

/**
 * Screen of the header or footer preview in the admin: only that part. The header gets room below
 * it for the menus to open.
 */
export const LayoutPreviewStage: React.FC<Props> = ({ children, part, heroToggle }) => {
  const [overHero, setOverHero] = useState(true)

  if (part === 'footer') return <div onClickCapture={stayHere}>{children}</div>

  const dark = !heroToggle || overHero
  return (
    <div onClickCapture={stayHere}>
      {/* Above the header, so no open menu covers it. */}
      {heroToggle && (
        <div
          aria-label="Versão do cabeçalho"
          className="flex justify-center gap-1 border-b border-black/10 bg-white p-2 text-xs font-semibold text-black"
          role="group"
        >
          {[
            { label: 'Sobre o hero', value: true },
            { label: 'Páginas sem hero', value: false },
          ].map((option) => (
            <button
              aria-pressed={overHero === option.value}
              className={cn(
                'rounded-full px-4 py-2',
                overHero === option.value && 'bg-black text-white',
              )}
              key={option.label}
              onClick={() => setOverHero(option.value)}
              type="button"
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
      {/* The Digio header is positioned against this box (the transform holds its `fixed`) and
          looks for `data-header-hero` to take its dark look. */}
      <div
        className={cn(
          'relative min-h-screen',
          heroToggle && 'transform-gpu',
          dark ? 'bg-navy-900' : 'bg-white',
        )}
        data-header-hero={heroToggle && overHero ? '' : undefined}
      >
        {children}
      </div>
    </div>
  )
}
