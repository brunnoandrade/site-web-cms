'use client'

import { ArrowLeft, ArrowRight } from 'lucide-react'
import React, { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

import { cn } from '@/utilities/ui'

const arrow =
  'flex size-14 items-center justify-center rounded-full bg-lilac-100 text-navy-900 transition-colors duration-200 hover:bg-white hover:text-[var(--button-accent-bg,var(--color-navy-900))] focus-visible:bg-white focus-visible:text-[var(--button-accent-bg,var(--color-navy-900))]'

/** Space between cards (`gap-4`). */
const GAP = 16
/** Critically damped spring: starts and stops softly, and keeps its speed between clicks. */
const STIFFNESS = 140
const DAMPING = 2 * Math.sqrt(STIFFNESS)

/**
 * Row of tall cards, stacked on phones (two columns on tablets). From 1024px the arrows move it
 * without an end: the cards slide and the one that leaves one side goes to the other.
 */
export const BenefitsRow: React.FC<{ children: React.ReactElement[] }> = ({ children }) => {
  const ref = useRef<HTMLUListElement>(null)
  const [turns, setTurns] = useState(0)
  // Position of the row in pixels: kept outside React because it changes on every frame.
  const motion = useRef({ position: 0, target: 0, speed: 0, frame: 0, time: 0 })
  const count = children.length
  // The live preview can add or remove cards.
  const first = ((turns % count) + count) % count
  const ordered = [...children.slice(first), ...children.slice(0, first)]

  useEffect(() => {
    const state = motion.current
    return () => cancelAnimationFrame(state.frame)
  }, [])

  const cards = () => Array.from(ref.current?.children ?? []) as HTMLElement[]

  /** Cards beyond the edge must be ready before they slide in. */
  const loadImages = () => {
    ref.current?.querySelectorAll('img').forEach((img) => (img.loading = 'eager'))
  }

  const go = (direction: 1 | -1) => {
    const el = ref.current
    const card = cards()[0]
    if (!el || !card) return
    const step = card.offsetWidth + GAP
    const state = motion.current
    el.scrollLeft = 0
    loadImages()

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      flushSync(() => setTurns((value) => value + direction))
      return
    }

    state.target += direction * step
    if (state.frame) return

    const tick = (time: number) => {
      // A background tab can pause the frames: never jump more than 1/30 s.
      const delta = Math.min((time - state.time) / 1000, 1 / 30)
      state.time = time
      state.speed +=
        (STIFFNESS * (state.target - state.position) - DAMPING * state.speed) * Math.max(delta, 0)
      state.position += state.speed * Math.max(delta, 0)

      const done = Math.abs(state.target - state.position) < 0.5 && Math.abs(state.speed) < 5
      if (done) state.position = state.target

      // Each full card travelled changes the order, so the position stays within one card.
      let moved = 0
      while (state.position >= step) {
        state.position -= step
        state.target -= step
        moved += 1
      }
      while (state.position < 0) {
        state.position += step
        state.target += step
        moved -= 1
      }
      if (moved) flushSync(() => setTurns((value) => value + moved))

      for (const item of cards()) {
        item.style.transform = state.position ? `translate3d(${-state.position}px,0,0)` : ''
      }

      if (done) {
        state.frame = 0
        state.speed = 0
      } else {
        state.frame = requestAnimationFrame(tick)
      }
    }

    state.time = performance.now()
    state.frame = requestAnimationFrame(tick)
  }

  return (
    <div className="flex flex-col">
      {count > 1 && (
        <div
          className={cn('mb-10 hidden justify-center gap-2 lg:flex', count <= 4 && 'xl:hidden')}
          onFocus={loadImages}
          onPointerEnter={loadImages}
        >
          <button aria-label="Anterior" className={arrow} onClick={() => go(-1)} type="button">
            <ArrowLeft aria-hidden className="size-5" />
          </button>
          <button aria-label="Próximo" className={arrow} onClick={() => go(1)} type="button">
            <ArrowRight aria-hidden className="size-5" />
          </button>
        </div>
      )}
      <ul
        className="m-0 flex list-none flex-col gap-4 p-0 md:grid md:grid-cols-2 lg:flex lg:flex-row lg:overflow-x-hidden"
        ref={ref}
      >
        {ordered.map((child) => (
          <li
            className="lg:w-[calc((100%-3rem)/4)] lg:min-w-[16.875rem] lg:shrink-0"
            key={child.key}
          >
            {child}
          </li>
        ))}
      </ul>
    </div>
  )
}
