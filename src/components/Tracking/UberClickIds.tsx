'use client'

import { useEffect } from 'react'

import { uberClickTarget, type UberZone } from '@/lib/uberClickIds'

/** What a click can report: links, the questions of the FAQ and the search of the help center. */
const TARGETS = 'a[href], summary, input[type="text"], input[type="search"]'

const zoneOf = (element: Element): UberZone => {
  if (element.closest('footer')) return 'footer'
  return element.closest('[data-hero]') ? 'hero' : 'page'
}

/** Position of the element among its siblings in the section, from 0 (see `uberClickIds.ts`). */
const indexOf = (element: HTMLElement, section: Element | null, zone: UberZone): number => {
  if (zone === 'hero') {
    return Array.from(element.closest('[data-hero]')?.querySelectorAll('a[href]') ?? []).indexOf(
      element,
    )
  }
  if (!section) return 0
  if (element.tagName === 'SUMMARY') {
    return Array.from(section.querySelectorAll('summary')).indexOf(element)
  }
  // A dropdown of documents counts as one: its links share the number of the document.
  if (section.getAttribute('id') === 'documentos') {
    const units = Array.from(section.querySelectorAll('a[href], details')).filter(
      (unit) => !unit.parentElement?.closest('details'),
    )
    return units.indexOf(element.closest('details') ?? element)
  }
  return Array.from(section.querySelectorAll('a[href]:not([href^="#"])')).indexOf(element)
}

/**
 * Lends the clicked element the id (or class) that the tags of the Uber Conta GTM container wait
 * for (rules and why in `lib/uberClickIds.ts`). One listener for the whole page; the blocks are
 * shared with other properties and stay as they are, except for the `data-anchor` of a block with
 * an anchor and the `data-hero` of the hero.
 *
 * The attribute is put back right after the click: left on the page, an id repeated in the list
 * of a carousel or a class that replaces the ones of the style would show.
 */
export const UberClickIds: React.FC = () => {
  useEffect(() => {
    let restore: (() => void) | null = null

    // Capture: before GTM's own click listener (on the document) reads the element.
    const before = (event: MouseEvent) => {
      restore = null
      const clicked = event.target as Element | null
      const element = clicked?.closest?.<HTMLElement>(TARGETS)
      if (!clicked || !element) return

      const zone = zoneOf(element)
      const section = element.closest('[data-anchor]')
      const target = uberClickTarget({
        pathname: window.location.pathname,
        zone,
        section: section?.id ?? '',
        kind:
          element.tagName === 'A' ? 'link' : element.tagName === 'SUMMARY' ? 'summary' : 'input',
        href: element.getAttribute('href') ?? '',
        text: element.innerText.replace(/\s+/g, ' ').trim(),
        index: indexOf(element, section, zone),
        insideDetails: Boolean(element.closest('details')),
      })
      if (!target) return

      // "All elements" tags read the id of what was clicked (a child of the summary, for
      // example); "just links" tags read the one of the link. Both get it.
      const holders = new Set<Element>([element, clicked])
      const saved = Array.from(holders, (holder) => ({
        holder,
        id: holder.getAttribute('id'),
        className: holder.getAttribute('class'),
      }))
      if (target.id) holders.forEach((holder) => holder.setAttribute('id', target.id as string))
      if (target.className) element.setAttribute('class', target.className)

      restore = () =>
        // After the tags of this click have read the element.
        window.setTimeout(() => {
          for (const { holder, id, className } of saved) {
            if (target.id) {
              if (id === null) holder.removeAttribute('id')
              else holder.setAttribute('id', id)
            }
            if (target.className && holder === element) {
              if (className === null) holder.removeAttribute('class')
              else holder.setAttribute('class', className)
            }
          }
        })
    }
    // Last in the bubble phase: GTM has already registered the click.
    const after = () => {
      restore?.()
      restore = null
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
