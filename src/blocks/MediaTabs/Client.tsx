'use client'

import React, { useId, useState } from 'react'

import { cn } from '@/utilities/ui'

type Tab = { id: string; label: string; image: React.ReactNode; content: React.ReactNode }

const red = '/brand/digio/glow-red.webp'
const blue = '/brand/digio/glow-blue.webp'

// The right side is the mirror of the left one. Blue first: the red light goes over it.
const glows = {
  left: [
    { src: blue, position: 'left-[-13.7%] top-[8.9%] w-[163.1%]' },
    { src: red, position: 'left-[38.1%] top-[-7.8%] w-[85.2%]' },
  ],
  right: [
    { src: blue, position: 'left-[-50%] top-[8.9%] w-[163.7%] -scale-x-100' },
    { src: red, position: 'left-[-23.9%] top-[-7.8%] w-[85.2%] -scale-x-100' },
  ],
}

/** Tabs follow the WAI-ARIA pattern (arrows, Home, End). */
export const MediaTabsClient: React.FC<{ tabs: Tab[]; imageRight: boolean }> = ({
  tabs,
  imageRight,
}) => {
  const [selected, setSelected] = useState(0)
  // The live preview can remove the selected tab.
  const active = Math.min(selected, tabs.length - 1)
  const id = useId()
  const buttons = React.useRef<(HTMLButtonElement | null)[]>([])
  const tabbed = tabs.length > 1

  const onKeyDown = (event: React.KeyboardEvent) => {
    const next = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: tabs.length - 1 }[
      event.key
    ]
    if (next === undefined) return
    event.preventDefault()
    const index = (next + tabs.length) % tabs.length
    setSelected(index)
    buttons.current[index]?.focus()
  }

  return (
    <div
      className={cn(
        'grid items-center gap-10 lg:gap-x-[7rem]',
        imageRight ? 'lg:grid-cols-[460fr_556fr]' : 'lg:grid-cols-[556fr_460fr]',
      )}
    >
      <div className={cn('relative isolate max-lg:hidden', imageRight && 'lg:order-2')}>
        {/* Blue and red lights behind the image (decorative): artwork, position and size of the
            design, relative to the image box. */}
        {glows[imageRight ? 'right' : 'left'].map(({ src, position }) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            alt=""
            aria-hidden
            className={cn('pointer-events-none absolute -z-10 max-w-none select-none', position)}
            draggable={false}
            key={src}
            loading="lazy"
            src={src}
          />
        ))}
        {/* Every image is in place, so switching tabs only fades between them. */}
        <div className="relative aspect-[556/548] overflow-hidden rounded-[1.25rem] bg-lilac-100">
          {tabs.map((tab, i) => (
            <div
              aria-hidden={i !== active || undefined}
              className={cn(
                'absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none',
                i !== active && 'opacity-0',
              )}
              key={tab.id}
            >
              {tab.image}
            </div>
          ))}
        </div>
      </div>
      <div>
        {tabbed && (
          <div
            aria-label="Opções"
            className="mb-6 flex w-fit lg:mb-8 max-w-full overflow-x-auto rounded-full bg-white p-1"
            onKeyDown={onKeyDown}
            role="tablist"
          >
            {tabs.map((tab, i) => (
              <button
                aria-controls={`${id}-panel-${i}`}
                aria-selected={i === active}
                className={cn(
                  'h-12 whitespace-nowrap rounded-full px-4 text-xs font-semibold transition-colors lg:text-sm',
                  i === active ? 'bg-navy-900 text-white' : 'text-navy-900',
                )}
                id={`${id}-tab-${i}`}
                key={tab.id}
                onClick={() => setSelected(i)}
                ref={(el) => {
                  buttons.current[i] = el
                }}
                role="tab"
                tabIndex={i === active ? 0 : -1}
                type="button"
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
        {/* The contents share one grid cell: the column keeps the height of the tallest one, so
            neither the tabs nor the section move when the tab changes. */}
        <div className="grid">
          {tabs.map((tab, i) => (
            <div
              className={cn('[grid-area:1/1]', i !== active && 'invisible')}
              key={tab.id}
              {...(tabbed
                ? {
                    'aria-labelledby': `${id}-tab-${i}`,
                    id: `${id}-panel-${i}`,
                    role: 'tabpanel',
                  }
                : {})}
            >
              {tab.content}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
