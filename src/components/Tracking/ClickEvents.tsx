'use client'

import { useEffect } from 'react'

import { clickEvent, gtmClickId, type ClickZone } from '@/lib/clickEvents'

/**
 * What counts as a click to report: links, the mega menu triggers and categories, the phone menu
 * sections and any element with `data-track-action` on itself (FAQ questions).
 */
const TARGETS =
  'a[href], button[data-track-action], [data-site-header] [data-mega-trigger], [data-site-header] button[aria-pressed], [data-site-header] summary, [data-site-footer] summary'

const zoneOf = (element: Element): ClickZone => {
  if (element.closest('[data-site-header]')) return 'menu'
  return element.closest('[data-site-footer]') ? 'footer' : 'page'
}

/** Name of the element: the given one, the card's title, the visible text or the accessible name. */
const textOf = (element: HTMLElement): string =>
  element.closest<HTMLElement>('[data-track-label]')?.dataset.trackLabel ||
  element.querySelector<HTMLElement>('h3')?.innerText ||
  element.innerText ||
  element.getAttribute('aria-label') ||
  element.querySelector('img')?.alt ||
  ''

/**
 * Sends the click events of the Digio site to the data layer (see lib/clickEvents.ts). One
 * listener for the whole page; components only mark what the text alone does not say, with
 * `data-track-label`, `data-track-action`, `data-track-slot` or `data-track-ignore`.
 */
export const ClickEvents: React.FC = () => {
  useEffect(() => {
    let pending: (() => void) | null = null

    // Capture: reads the element before a handler changes the page, and lends it the id before
    // GTM's own click listener (on the document) runs.
    const before = (event: MouseEvent) => {
      pending = null
      const element = (event.target as Element | null)?.closest?.<HTMLElement>(TARGETS)
      if (!element || element.closest('[data-track-ignore]')) return

      const action = element.closest<HTMLElement>('[data-track-action]')?.dataset.trackAction
      const data = clickEvent({
        zone: zoneOf(element),
        pathname: window.location.pathname,
        text: textOf(element),
        action,
      })
      const id = gtmClickId({
        slot: element.closest<HTMLElement>('[data-track-slot]')?.dataset.trackSlot,
        action,
        href: element.getAttribute('href'),
        narrow: window.matchMedia('(max-width: 899px)').matches,
      })
      const clicked = event.target as Element
      const previousId = clicked.getAttribute('id')
      if (id) clicked.setAttribute('id', id)

      pending = () => {
        if (data) (window.dataLayer ??= []).push(data)
        if (!id) return
        // After the tags of this click have read the element.
        window.setTimeout(() => {
          if (previousId === null) clicked.removeAttribute('id')
          else clicked.setAttribute('id', previousId)
        })
      }
    }
    // Last in the bubble phase: GTM has already registered the click, which its tags read.
    const after = () => {
      pending?.()
      pending = null
    }

    window.addEventListener('click', before, true)
    window.addEventListener('click', after)
    return () => {
      window.removeEventListener('click', before, true)
      window.removeEventListener('click', after)
    }
  }, [])

  return null
}
