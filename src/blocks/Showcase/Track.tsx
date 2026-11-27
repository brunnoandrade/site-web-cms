'use client'

import { ArrowLeft, ArrowRight } from 'lucide-react'
import React, { useCallback, useEffect, useRef, useState } from 'react'

import { cn } from '@/utilities/ui'

const arrow =
  'flex size-14 items-center justify-center rounded-full bg-lilac-100 text-navy-900 transition-colors duration-200 enabled:hover:bg-white enabled:hover:text-[var(--button-accent-bg,var(--color-navy-900))] enabled:focus-visible:bg-white disabled:text-navy-900/30'

/**
 * Row of the showcase cards. Phones: stacked. From 1024px: one wide card and the tall ones side
 * by side, scrolling inside the container, with arrows below (disabled at each end, no loop).
 */
export const ShowcaseTrack: React.FC<{ children: React.ReactNode[] }> = ({ children }) => {
  const ref = useRef<HTMLUListElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  const measure = useCallback(() => {
    const el = ref.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setEdges({ start: el.scrollLeft <= 1, end: el.scrollLeft >= max - 1 })
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [measure])

  const go = (direction: 1 | -1) => {
    const el = ref.current
    const card = el?.lastElementChild as HTMLElement | null
    if (el && card) el.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: 'smooth' })
  }

  return (
    <div>
      {/* No scroll anchoring: the hover moves text inside the cards, and the browser would scroll
          the page to keep it in place, pushing the sections below. */}
      <ul
        className="[overflow-anchor:none] m-0 flex list-none flex-col gap-4 p-0 lg:-m-1 lg:snap-x lg:snap-mandatory lg:scroll-p-1 lg:flex-row lg:overflow-x-auto lg:p-1 lg:[scrollbar-width:none] lg:[&::-webkit-scrollbar]:hidden"
        onScroll={measure}
        ref={ref}
      >
        {children.map((child, i) => (
          <li
            className={cn(
              'lg:shrink-0 lg:snap-start',
              // The wide card takes what one tall card leaves free.
              i === 0 ? 'lg:w-[calc(100%-22.8125rem-1rem)]' : 'lg:w-[22.8125rem]',
            )}
            key={i}
          >
            {child}
          </li>
        ))}
      </ul>
      {children.length > 2 && (
        <div className="mt-10 hidden justify-center gap-2 lg:flex">
          <button
            aria-label="Anterior"
            className={arrow}
            disabled={edges.start}
            onClick={() => go(-1)}
            type="button"
          >
            <ArrowLeft aria-hidden className="size-5" />
          </button>
          <button
            aria-label="Próximo"
            className={arrow}
            disabled={edges.end}
            onClick={() => go(1)}
            type="button"
          >
            <ArrowRight aria-hidden className="size-5" />
          </button>
        </div>
      )}
    </div>
  )
}
