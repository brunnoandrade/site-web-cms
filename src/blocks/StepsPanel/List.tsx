'use client'

import React, { useId, useState } from 'react'

import type { StepsPanelBlock } from '@/payload-types'

import { Media } from '@/components/Media'
import { cn } from '@/utilities/ui'

type Steps = NonNullable<StepsPanelBlock['steps']>

/** White card: the steps as an accordion (one always open) and the picture of the open one. */
export const StepsPanelList: React.FC<{ steps: Steps; button: React.ReactNode }> = ({
  steps,
  button,
}) => {
  const [selected, setActive] = useState(0)
  // The live preview can remove the open step.
  const active = Math.min(selected, steps.length - 1)
  const tabs = React.useRef<(HTMLButtonElement | null)[]>([])
  const id = useId()
  const current = steps[active]?.image ?? steps[0]?.image
  const image = current && typeof current === 'object' ? current : null

  // Numbered tabs of the phone layout (WAI-ARIA: arrows, Home, End).
  const onKeyDown = (event: React.KeyboardEvent) => {
    const next = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: steps.length - 1 }[
      event.key
    ]
    if (next === undefined) return
    event.preventDefault()
    const index = (next + steps.length) % steps.length
    setActive(index)
    tabs.current[index]?.focus()
  }

  return (
    <div className="grid gap-4 rounded-[1.5rem] bg-white p-2 lg:grid-cols-2 lg:gap-6 lg:rounded-[2rem] lg:p-5">
      {/* Phones and tablets: numbers in a bar, then the open step. */}
      <div className="lg:hidden">
        <div
          aria-label="Passos"
          className="flex justify-between gap-1 overflow-x-auto rounded-2xl bg-lilac-100 p-2"
          onKeyDown={onKeyDown}
          role="tablist"
        >
          {steps.map((step, i) => (
            <button
              aria-controls={`${id}-panel-${i}`}
              aria-label={`${i + 1}. ${step.title}`}
              aria-selected={i === active}
              className={cn(
                'h-9 min-w-11 flex-1 rounded-[0.5rem] text-sm font-semibold tabular-nums transition-colors duration-300',
                i === active ? 'bg-brand-blue text-white' : 'text-navy-900/65',
              )}
              id={`${id}-tab-${i}`}
              key={step.id ?? i}
              onClick={() => setActive(i)}
              ref={(el) => {
                tabs.current[i] = el
              }}
              role="tab"
              tabIndex={i === active ? 0 : -1}
              type="button"
            >
              {String(i + 1).padStart(2, '0')}
            </button>
          ))}
        </div>
        {/* Same grid cell for every step: the picture below does not move between them. */}
        <div className="grid px-2 pt-6">
          {steps.map((step, i) => (
            <div
              aria-labelledby={`${id}-tab-${i}`}
              className={cn('[grid-area:1/1]', i !== active && 'invisible')}
              id={`${id}-panel-${i}`}
              key={step.id ?? i}
              role="tabpanel"
            >
              <h3 className="m-0 text-lg font-semibold leading-6">{step.title}</h3>
              {step.text && (
                <p className="m-0 mt-2 text-sm leading-5 text-navy-900/75">{step.text}</p>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col items-start gap-6 max-lg:contents">
        <ol className="m-0 w-full list-none p-0 max-lg:hidden">
          {steps.map((step, i) => {
            const open = i === active
            return (
              <li
                className={cn('rounded-2xl transition-colors duration-300', open && 'bg-lilac-50')}
                key={step.id ?? i}
              >
                <h3 className="m-0">
                  <button
                    aria-controls={`${id}-${i}`}
                    aria-expanded={open}
                    className="group flex w-full items-start gap-4 p-4 text-left"
                    onClick={() => setActive(i)}
                    type="button"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        'flex size-14 shrink-0 items-center justify-center rounded-[0.5rem] text-sm font-semibold tabular-nums transition-colors duration-300',
                        open ? 'bg-brand-blue text-white' : 'bg-lilac-100 text-brand-blue',
                      )}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0">
                      <span
                        className={cn(
                          'block text-base font-semibold leading-6 transition-colors duration-300',
                          open
                            ? 'text-navy-900'
                            : 'flex min-h-14 items-center text-navy-900/65 group-hover:text-navy-900',
                        )}
                      >
                        {step.title}
                      </span>
                    </span>
                  </button>
                </h3>
                {step.text && (
                  // Pulled up beside the number, under the title.
                  <p
                    className="m-0 -mt-12 pb-4 pl-[5.5rem] pr-4 text-sm leading-6 text-navy-900/75"
                    hidden={!open}
                    id={`${id}-${i}`}
                  >
                    {step.text}
                  </p>
                )}
              </li>
            )
          })}
        </ol>
        {button && <div className="mt-auto max-lg:order-last max-lg:w-full max-lg:px-2 max-lg:pb-2">{button}</div>}
      </div>
      <div className="relative aspect-[311/359] overflow-hidden rounded-2xl bg-lilac-50 max-lg:mx-2 md:max-lg:mx-auto md:max-lg:aspect-square md:max-lg:w-[30rem] lg:aspect-[532/571]">
        {image && (
          <Media
            fill
            imgClassName="object-cover"
            key={image.id}
            resource={image}
            size="(min-width: 1024px) 532px, 100vw"
          />
        )}
      </div>
    </div>
  )
}
