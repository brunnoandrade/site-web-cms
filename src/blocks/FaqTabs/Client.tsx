'use client'

import { ChevronDown, Plus } from 'lucide-react'
import React, { useId, useState } from 'react'

import type { Faq, FaqTabsBlock } from '@/payload-types'

import { ArrowRightIcon } from '@/components/ArrowRightIcon'
import { CMSLink } from '@/components/Link'
import RichText from '@/components/RichText'
import { cn } from '@/utilities/ui'

type Tab = { id: string; label: string; faqs: Faq[] }

/**
 * White rounded card: title, tabs and an accordion (one open at a time, the first starts open;
 * with `expandAll`, all start open and close one by one). `folder`: full width, folder-like tabs,
 * round chevrons and every question closed at first. Tabs follow the WAI-ARIA pattern (arrows, Home, End); the accordion uses buttons with
 * aria-expanded.
 */
export const FaqTabsClient: React.FC<{
  heading: string
  tabs: Tab[]
  moreLink?: FaqTabsBlock['moreLink']
  expandAll?: boolean
  folder?: boolean
}> = ({ heading, tabs, moreLink, expandAll, folder }) => {
  const [active, setActive] = useState(0)
  // Questions the visitor toggled in the current tab, away from their initial state.
  const [toggled, setToggled] = useState<number[]>([])
  // Open before the visitor touches it: the first one, or none in the folder style.
  const initial = folder ? -1 : 0
  const isOpen = (i: number) =>
    expandAll ? !toggled.includes(i) : (toggled.length ? toggled[0] : initial) === i
  const toggle = (i: number) =>
    setToggled((current) => {
      if (expandAll) {
        return current.includes(i) ? current.filter((item) => item !== i) : [...current, i]
      }
      // -1: the open one was closed.
      return [(current.length ? current[0] : initial) === i ? -1 : i]
    })
  const id = useId()
  const buttons = React.useRef<(HTMLButtonElement | null)[]>([])

  const select = (next: number) => {
    const index = (next + tabs.length) % tabs.length
    setActive(index)
    setToggled([])
    buttons.current[index]?.focus()
  }
  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowRight') select(active + 1)
    else if (event.key === 'ArrowLeft') select(active - 1)
    else if (event.key === 'Home') select(0)
    else if (event.key === 'End') select(tabs.length - 1)
    else return
    event.preventDefault()
  }

  return (
    <div className="bg-lilac-50">
      <section className="rounded-[1.5rem] digio:rounded-[1.25rem] bg-white px-4 pb-8 pt-10 lg:rounded-[2.5rem] digio:lg:rounded-[2rem] lg:px-0 lg:pb-14 lg:pt-16">
        <div
          className={cn('mx-auto', folder ? 'max-w-[76rem] lg:px-8 xl:px-0' : 'max-w-[46.625rem]')}
        >
          <h2 className="m-0 text-[1.75rem] font-normal leading-tight text-navy-900 max-lg:text-left lg:text-center lg:text-[3rem] digio:ds-display-4">
            {heading}
          </h2>

          {tabs.length > 1 && (
            <div
              aria-label={heading}
              className={cn(
                'mt-6 flex lg:mt-8',
                folder
                  ? 'gap-2 border-b border-navy-900/15 lg:mt-10'
                  : 'w-fit rounded-full bg-lilac-100 p-1 lg:mx-auto',
              )}
              onKeyDown={onKeyDown}
              role="tablist"
            >
              {tabs.map((tab, i) => (
                <button
                  aria-controls={`${id}-panel`}
                  aria-selected={i === active}
                  className={cn(
                    'text-xs font-semibold transition-colors lg:text-sm digio:max-lg:text-[0.625rem]',
                    folder
                      ? cn(
                          '-mb-px h-12 rounded-t-xl border border-b-0 px-6',
                          i === active
                            ? 'border-navy-900/15 bg-white text-navy-900'
                            : 'border-transparent text-navy-900/65',
                        )
                      : cn(
                          'h-10 rounded-full px-4',
                          i === active
                            ? 'bg-[var(--button-accent-bg,#cc0b2f)] text-white'
                            : 'text-navy-900',
                        ),
                  )}
                  id={`${id}-tab-${i}`}
                  key={tab.id}
                  onClick={() => {
                    setActive(i)
                    setToggled([])
                  }}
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

          <div
            aria-labelledby={`${id}-tab-${active}`}
            className={cn(!folder && 'mt-8 border-t border-navy-900/10 lg:mt-10 digio:border-t-0')}
            id={`${id}-panel`}
            role="tabpanel"
          >
            {tabs[active].faqs.map((faq, i) => {
              const expanded = isOpen(i)
              return (
                // Hover, focus and open: the whole item (text, answer and divider) slides right and turns blue.
                <div
                  className={cn(
                    'group border-b border-navy-900/10 transition-[margin] duration-300 ease-out motion-reduce:transition-none lg:hover:ml-4 lg:has-[:focus-visible]:ml-4',
                    folder && 'border-navy-900/15 px-4',
                  )}
                  key={faq.id}
                >
                  <h3 className="m-0">
                    <button
                      aria-controls={`${id}-answer-${i}`}
                      aria-expanded={expanded}
                      className={cn(
                        folder ? 'py-4' : 'py-5',
                        'flex w-full items-center justify-between gap-4 text-left text-sm font-semibold transition-colors duration-300 group-hover:text-[var(--faq-tabs-active,#1a51eb)] focus-visible:text-[var(--faq-tabs-active,#1a51eb)] lg:text-base',
                        expanded && !expandAll
                          ? 'text-[var(--faq-tabs-open,var(--faq-tabs-active,#1a51eb))]'
                          : 'text-navy-900',
                      )}
                      data-track-action="duvida"
                      onClick={() => toggle(i)}
                      type="button"
                    >
                      {faq.question}
                      {folder ? (
                        <span
                          aria-hidden
                          className="grid size-6 shrink-0 place-items-center rounded-full bg-navy-900 text-white"
                        >
                          <ChevronDown
                            className={cn(
                              'size-4 transition-transform duration-300',
                              expanded && 'rotate-180',
                            )}
                          />
                        </span>
                      ) : (
                        <Plus
                          aria-hidden
                          className={cn(
                            'size-4 shrink-0 transition-transform duration-300',
                            expanded && 'rotate-45',
                          )}
                        />
                      )}
                    </button>
                  </h3>
                  <div hidden={!expanded} id={`${id}-answer-${i}`}>
                    <RichText
                      className={cn(
                        'pb-5 text-sm text-navy-900/70 [&_a]:text-xs [&_a]:font-semibold [&_a]:no-underline [&_a]:text-brand-blue [&_a]:break-words [&_p]:m-0 [&_p]:mb-2 [&_p]:text-sm [&_p]:leading-6 digio:max-lg:[&_p]:text-xs digio:max-lg:[&_p]:leading-5',
                        expandAll && '[&_p:last-child]:mb-0',
                      )}
                      data={faq.answer}
                      enableGutter={false}
                    />
                  </div>
                </div>
              )
            })}
          </div>

          {moreLink && (
            <div className="mt-8 flex lg:justify-center">
              <CMSLink
                {...moreLink}
                appearance="secondary"
                className="h-12 rounded-full bg-lilac-100 px-6 text-sm font-semibold text-navy-900 transition-colors duration-200 hover:bg-transparent digio:hover:bg-white hover:text-[var(--button-accent-bg,#cc0b2f)] focus-visible:bg-transparent focus-visible:text-[var(--button-accent-bg,#cc0b2f)] digio:max-lg:h-11 digio:max-lg:text-xs"
              >
                <ArrowRightIcon className="size-[15px]" />
              </CMSLink>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
