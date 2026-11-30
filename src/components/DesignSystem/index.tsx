'use client'

import React, { useMemo, useState } from 'react'

import type { SampleGroup } from '@/lib/designSystem/examples'
import { cn } from '@/utilities/ui'

import { examplesPage } from './Blocks'
import { Buttons } from './Buttons'
import { Colors } from './Colors'
import { Icons } from './Icons'
import { Inspector } from './Inspector'
import { Radius } from './Radius'
import { chromeFont, chromeText, type PageProps, type Selection } from './shared'
import { Type } from './Type'

type Page = { id: string; label: string; View: React.FC<PageProps>; inspect: boolean }

type Group = { title: string; pages: Page[] }

const menuOf = (examples: SampleGroup[], pictures: Record<string, string>): Group[] => [
  { title: 'Exemplos', pages: [examplesPage(examples, pictures)] },
  {
    title: 'Fundamentos',
    pages: [
      { id: 'colors', label: 'Cores', View: Colors, inspect: true },
      { id: 'type', label: 'Tipografia', View: Type, inspect: false },
      { id: 'radius', label: 'Cantos', View: Radius, inspect: false },
      { id: 'icons', label: 'Ícones', View: Icons, inspect: true },
    ],
  },
  {
    title: 'Componentes base',
    pages: [{ id: 'buttons', label: 'Botões', View: Buttons, inspect: true }],
  },
]

/** Catalog of the design system of one property, rendered with the site's own CSS and fonts. */
export const DesignSystem: React.FC<{
  name: string
  preset?: string | null
  examples: SampleGroup[]
  icons: string[]
  /** Picture of each sample, by its id. */
  pictures: Record<string, string>
}> = ({ name, preset, examples, icons, pictures }) => {
  const menu = useMemo(() => menuOf(examples, pictures), [examples, pictures])
  const pages = menu.flatMap((group) => group.pages)
  const [pageID, setPageID] = useState(pages[0].id)
  const [selection, setSelection] = useState<Selection | null>(null)
  const page = pages.find((item) => item.id === pageID) ?? pages[0]

  return (
    // Covers the whole screen, above the site's admin bar.
    <div
      // Read by scripts/design-system-thumbs.ts.
      data-samples={JSON.stringify(
        examples.flatMap((group) => group.samples.map((sample) => sample.id)),
      )}
      className="fixed inset-0 z-[80] flex flex-col bg-neutral-100 md:flex-row"
      style={chromeFont}
    >
      <nav
        aria-label="Seções do design system"
        className={cn(
          chromeText,
          'shrink-0 border-b border-neutral-200 bg-white p-3 md:w-52 md:overflow-y-auto md:border-r md:border-b-0',
        )}
      >
        <p className="mb-3 text-sm font-semibold">{name}</p>
        {menu.map((group) => (
          <div className="md:mb-4" key={group.title}>
            <p className="mb-1 text-xs text-neutral-500">{group.title}</p>
            <ul className="mb-2 flex flex-wrap gap-1 md:mb-0 md:flex-col">
              {group.pages.map((item) => (
                <li key={item.id}>
                  <button
                    aria-current={page.id === item.id ? 'page' : undefined}
                    className={cn(
                      'w-full rounded-md px-3 py-1.5 text-left text-sm',
                      page.id === item.id
                        ? 'bg-blue-50 font-semibold text-blue-700'
                        : 'hover:bg-neutral-100',
                    )}
                    onClick={() => {
                      setPageID(item.id)
                      setSelection(null)
                    }}
                    type="button"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <main
        className="min-h-0 min-w-0 flex-1 overflow-y-auto p-4 md:p-6"
        id="conteudo"
        key={page.id}
      >
        <page.View icons={icons} onSelect={setSelection} preset={preset} selected={selection?.id} />
      </main>

      {page.inspect && (
        <aside
          aria-label="Inspecionar"
          className={cn(
            chromeText,
            'shrink-0 overflow-y-auto border-t border-neutral-200 bg-white p-3 md:w-64 md:border-t-0 md:border-l',
            // Narrow screens: the panel appears only with an item selected.
            selection ? 'max-md:max-h-[45%]' : 'max-md:hidden',
          )}
        >
          <p className="mb-3 text-xs font-semibold tracking-wide text-neutral-500 uppercase">
            Inspecionar
          </p>
          <Inspector key={selection?.id} selection={selection} />
        </aside>
      )}
    </div>
  )
}
