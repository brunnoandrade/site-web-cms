'use client'

import { ArrowLeft, ArrowRight } from 'lucide-react'
import React, { useCallback, useEffect, useLayoutEffect, useRef } from 'react'

import { cn } from '@/utilities/ui'

const arrow =
  'flex size-14 items-center justify-center rounded-full bg-lilac-100 text-navy-900 transition-colors duration-200 hover:bg-white hover:text-[var(--button-accent-bg,var(--color-navy-900))] focus-visible:bg-white focus-visible:text-[var(--button-accent-bg,var(--color-navy-900))]'

/**
 * Edge-to-edge scroll-snap row with round arrows below it. It loops: the cards are repeated
 * before and after, so the row always fills the screen (even with few cards), the arrows never
 * run out and the card before the first one peeks at the left edge. The first card lines up with
 * the page container. Only the middle set is real (the copies are hidden from assistive
 * technology and skipped by the keyboard, but they react to the mouse like the others). The three sets are already in the server HTML so the row never
 * grows after load; it stays invisible until the script has placed it on the middle set, and
 * without JavaScript a <noscript> rule shows it as it is.
 */
export const CarouselScroller: React.FC<{
  children: React.ReactNode[]
  labels?: { list?: string | null; prev?: string | null; next?: string | null }
}> = ({ children, labels }) => {
  const ref = useRef<HTMLUListElement>(null)
  const count = children.length
  const loops = count > 1
  const reps = loops ? 3 : 1

  // Start on the middle set, with its first card at the container's edge, then show the row.
  useLayoutEffect(() => {
    const el = ref.current
    if (el && reps === 3) {
      const first = el.children[0] as HTMLElement
      const middle = el.children[count] as HTMLElement
      el.scrollLeft = middle.offsetLeft - first.offsetLeft
    }
    // The copies keep hover and click (so every card has the same effects) but stay out of the tab order.
    el?.querySelectorAll('[data-copy] a, [data-copy] button').forEach((node) =>
      node.setAttribute('tabindex', '-1'),
    )
    // Set on the DOM node, not in state: showing the row needs no new render.
    el?.setAttribute('data-ready', '')
  }, [reps, count])

  // Past the middle set, jump one set back or forward: the cards are identical, so nothing moves.
  const recenter = useCallback(() => {
    const el = ref.current
    if (!el || reps !== 3) return
    const first = el.children[0] as HTMLElement
    const middle = el.children[count] as HTMLElement
    const last = el.children[count * 2] as HTMLElement
    const set = middle.offsetLeft - first.offsetLeft
    if (el.scrollLeft < set * 0.5) el.scrollLeft += set
    else if (el.scrollLeft > last.offsetLeft - first.offsetLeft - set * 0.5) el.scrollLeft -= set
  }, [reps, count])

  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  const onScroll = () => {
    clearTimeout(timer.current)
    timer.current = setTimeout(recenter, 140)
  }

  const go = (direction: 1 | -1) => {
    const el = ref.current
    const card = el?.firstElementChild as HTMLElement | null
    if (!el || !card) return
    el.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: 'smooth' })
  }

  return (
    <div>
      <noscript>
        <style>{'[data-carousel]{opacity:1!important}'}</style>
      </noscript>
      <ul
        aria-label={labels?.list || 'Soluções'}
        className={cn(
          'm-0 flex list-none snap-x snap-mandatory gap-4 overflow-x-auto p-0 px-4 [scroll-padding-inline:1rem] [scrollbar-width:none] lg:px-[max(2rem,calc((100%-(var(--container-max,80rem)-4rem))/2))] lg:[scroll-padding-inline:max(2rem,calc((100%-(var(--container-max,80rem)-4rem))/2))] [&::-webkit-scrollbar]:hidden',
          // Digio phones: the current card sits in the middle, its neighbours peek on both sides.
          'digio:max-lg:px-[max(1rem,calc((100%-18.75rem)/2))] digio:max-lg:[scroll-padding-inline:0] digio:max-lg:[&>li]:snap-center',
          'transition-opacity duration-300',
          '[&:not([data-ready])]:opacity-0',
        )}
        data-carousel
        onScroll={onScroll}
        ref={ref}
        tabIndex={0}
      >
        {Array.from({ length: reps }, (_, rep) =>
          children.map((child, i) => {
            const copy = reps === 3 && rep !== 1
            return (
              <li
                aria-hidden={copy || undefined}
                className="w-[18.75rem] shrink-0 snap-start lg:w-[365px]"
                data-copy={copy || undefined}
                key={`${rep}-${i}`}
              >
                {child}
              </li>
            )
          }),
        )}
      </ul>
      {loops && (
        <div className="mt-10 hidden justify-center gap-2 lg:flex">
          <button
            aria-label={labels?.prev || 'Anterior'}
            className={arrow}
            onClick={() => go(-1)}
            type="button"
          >
            <ArrowLeft aria-hidden className="size-5" />
          </button>
          <button
            aria-label={labels?.next || 'Próximo'}
            className={arrow}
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
