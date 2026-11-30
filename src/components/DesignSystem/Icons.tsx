'use client'

import React from 'react'

import { Icon } from '@/components/Icon'
import { HELP_ICONS } from '@/fields/icon'
import { usageOf } from '@/lib/designSystem/components'
import { cn } from '@/utilities/ui'

import { chromeText, PageTitle, type PageProps } from './shared'

type Option = (typeof HELP_ICONS)[number]

const labelOf = (option: Option) =>
  typeof option.label === 'string' ? option.label : option.label.pt

export const Icons: React.FC<PageProps> = ({ preset, icons, selected, onSelect }) => {
  // A property with a defined set of components shows only the icons chosen in its content.
  const used = usageOf(preset)
  const groups = [
    {
      title: 'Ícones',
      description: used ? 'Os ícones em uso hoje.' : 'Disponíveis nos campos de ícone.',
      options: used ? HELP_ICONS.filter((option) => icons.includes(option.value)) : HELP_ICONS,
    },
  ]

  return groups.map((group) => (
    <section className="mb-8" key={group.title}>
      <PageTitle description={group.description} title={group.title} />
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] gap-3">
        {group.options.map((option) => (
          <li key={option.value}>
            <button
              aria-pressed={selected === `icon-${option.value}`}
              className={cn(
                'flex h-full w-full flex-col items-center gap-2 rounded-lg border bg-white p-3',
                selected === `icon-${option.value}`
                  ? 'border-blue-600 ring-2 ring-blue-600'
                  : 'border-neutral-200',
              )}
              onClick={() =>
                onSelect({
                  id: `icon-${option.value}`,
                  title: labelOf(option),
                  preview: (
                    <div className="mb-3 flex justify-center rounded-md border border-black/10 p-4">
                      <Icon className="size-12" name={option.value} />
                    </div>
                  ),
                  rows: [
                    { label: 'Nome no admin', value: labelOf(option) },
                    { label: 'Valor', value: option.value },
                    { label: 'Código', value: `<Icon name="${option.value}" />` },
                  ],
                })
              }
              type="button"
            >
              {/* The icon takes the theme's text color. */}
              <Icon className="size-7" name={option.value} />
              <span className={cn(chromeText, 'text-center text-[11px]')}>{labelOf(option)}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  ))
}
