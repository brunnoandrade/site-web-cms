'use client'

import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useId, useRef, useState } from 'react'

import type { Header } from '@/payload-types'

import { Icon } from '@/components/Icon'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import { cn } from '@/utilities/ui'

import { BrandLogo } from './BrandLogo'

type NavItem = NonNullable<Header['navItems']>[number]
type Mega = NonNullable<NavItem['mega']>

/**
 * Digio header, two looks (design). It stays at the top of the screen while the page scrolls.
 * - page with a hero (`[data-header-hero]`): translucent blue pill, white text, white CTA; once
 *   scrolled it stays translucent, with a denser blue (digio.css);
 * - any other page: light pill with a border, navy text, red CTA.
 * The look comes from CSS (`header-dark` variant), so there is no flash on load.
 *
 * Mega menu (desktop): a trigger with a chevron opens a panel under the pill (categories on the
 * left, the items of the chosen category in the middle, a promo card on the right). While it is
 * open the header takes the light look, even over a hero (`data-menu-open` turns `header-dark` off),
 * and the open item turns blue (the chevron stays down). It opens only on click/Enter (hover just lightens the link) and closes with Esc or a click
 * outside. Under 1024px everything sits in one pill and the links open
 * in a panel below it, with each mega menu as a disclosure of its categories.
 */
export const HeaderClient: React.FC<{ data: Partial<Header> }> = ({ data }) => {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<number | null>(null)
  const [category, setCategory] = useState(0)
  // Last opened menu: the panel stays mounted (hidden) so it can fade out with its content.
  const [shown, setShown] = useState<number | null>(() => {
    const first = (data?.navItems ?? [])
      .filter((item) => (item.kind === 'mega' ? item.mega?.label : item.link))
      .findIndex((item) => item.kind === 'mega')
    return first < 0 ? null : first
  })
  const pathname = usePathname()
  const rootId = useId()
  const panelId = `${rootId}-menu`
  const headerRef = useRef<HTMLElement>(null)
  const items = (data?.navItems ?? []).filter((item) =>
    item.kind === 'mega' ? item.mega?.label : item.link,
  )
  const promo = data?.promo?.enable ? data.promo : null

  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const [openedAt, setOpenedAt] = useState(pathname)
  if (openedAt !== pathname) {
    setOpenedAt(pathname)
    setOpen(false)
    setActive(null)
  }

  const toggleMega = (index: number) => {
    setCategory(0)
    setShown(index)
    setActive((current) => (current === index ? null : index))
  }

  // The mega menu is desktop only: left open while the window shrinks, it would keep the light
  // look on the phone header.
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onChange = () => {
      if (!desktop.matches) setActive(null)
    }
    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!open && active === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      if (active !== null) {
        headerRef.current?.querySelector<HTMLElement>(`[data-mega-trigger="${active}"]`)?.focus()
        setActive(null)
      }
    }
    const onPointer = (event: PointerEvent) => {
      if (active !== null && !headerRef.current?.contains(event.target as Node)) setActive(null)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointer)
    }
  }, [open, active])

  const shownItem = shown !== null ? items[shown] : undefined
  const mega: Mega | null = shownItem?.kind === 'mega' ? (shownItem.mega ?? null) : null
  const categories = mega?.categories ?? []
  const current = categories[Math.min(category, Math.max(categories.length - 1, 0))]
  const megaOpen = active !== null && Boolean(mega)

  const trigger =
    'inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold transition-colors duration-200 hover:text-brand-blue header-dark:hover:text-[var(--nav-hover,#40ede2)]'

  return (
    <header
      className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-2 lg:pt-4"
      data-header-scrolled={scrolled ? '' : undefined}
      data-menu-open={megaOpen ? '' : undefined}
      data-site-header
      ref={headerRef}
    >
      <div className="container relative flex items-center justify-between gap-4 max-lg:pointer-events-auto max-lg:!w-[calc(100%-1rem)] max-lg:rounded-2xl max-lg:border max-lg:border-black/10 max-lg:bg-lilac-50 max-lg:px-4 max-lg:py-2 max-lg:text-navy-900 max-lg:backdrop-blur-md max-lg:header-dark:border-transparent max-lg:header-dark:bg-transparent lg:header-dark:bg-origin-border max-lg:header-dark:bg-origin-border max-lg:header-dark:bg-[image:var(--header-pill-bg,linear-gradient(90deg,rgb(6_32_88/0.7),rgb(6_40_112/0.18)))] max-lg:header-dark:text-white">
        <div
          className={cn(
            // The colors are set at every width (under 1024px they match the outer pill, so nothing
            // shows): crossing the breakpoint must not run the transition meant for the mega menu.
            'pointer-events-auto flex items-center gap-8 border-black/10 bg-lilac-50 text-navy-900 header-dark:border-transparent header-dark:bg-transparent header-dark:text-white lg:h-16 lg:rounded-2xl lg:border lg:px-6 lg:backdrop-blur-md lg:transition-colors lg:duration-300 lg:header-dark:bg-origin-border lg:header-dark:bg-[image:var(--header-pill-bg,linear-gradient(90deg,rgb(6_32_88/0.7),rgb(6_40_112/0.18)))]',
            megaOpen && 'lg:border-navy-900/40',
          )}
        >
          <Link aria-label="Digio, página inicial" data-track-ignore href="/">
            <BrandLogo className="header-dark:hidden max-lg:h-6" eager image={data?.logo} />
            <BrandLogo
              className="hidden header-dark:block max-lg:h-6"
              eager
              image={data?.logoDark}
              variant="white"
            />
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-6 lg:flex">
            {items.map((item, i) =>
              item.kind === 'mega' ? (
                <button
                  aria-controls={panelId}
                  aria-expanded={active === i}
                  className={cn(trigger, active === i && 'text-brand-blue')}
                  data-mega-trigger={i}
                  key={i}
                  onClick={() => toggleMega(i)}
                  type="button"
                >
                  {item.mega?.label}
                  <ChevronDown aria-hidden className="size-3" />
                </button>
              ) : (
                <CMSLink key={i} {...item.link} appearance="inline" className={trigger} />
              ),
            )}
          </nav>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          {data?.enableCta && data.cta && (
            <div className="contents" data-track-slot="header-cta">
              <CMSLink
                {...data.cta}
                appearance="accent"
                className="digio:h-10 digio:lg:h-12 max-lg:px-3 max-lg:text-xs lg:px-4"
                size="sm"
              />
            </div>
          )}
          <button
            aria-controls={`${rootId}-mobile`}
            aria-expanded={open}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex size-10 items-center justify-center rounded-lg bg-navy-900/10 max-lg:rounded-[0.5rem] hover:bg-navy-900/20 header-dark:bg-white/15 header-dark:hover:bg-white/25 lg:hidden"
            onClick={() => setOpen((value) => !value)}
            type="button"
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>

        {/* Mega menu panel (desktop). The top padding keeps the pointer inside the header. */}
        {mega && (
          <div
            className={cn(
              'pointer-events-auto absolute inset-x-8 top-full z-10 hidden origin-top pt-2 transition-[opacity,transform,visibility] duration-300 ease-out motion-reduce:transition-none lg:block',
              megaOpen
                ? 'visible translate-y-0 scale-100 opacity-100'
                : 'invisible -translate-y-2 scale-[0.98] opacity-0',
            )}
            id={panelId}
          >
            <div className="grid grid-cols-[minmax(260px,24%)_minmax(0,1fr)_minmax(260px,24%)] gap-3 rounded-[1.75rem] digio:rounded-[2rem] bg-[var(--menu-panel-bg,#f4f5f7)] p-2.5 text-navy-900 shadow-[0_24px_48px_-24px_rgba(0,20,80,0.35)]">
              <div className="flex min-h-[26rem] flex-col rounded-[1.25rem] bg-white p-6">
                <p className="m-0 text-sm text-navy-900/40">
                  {data?.categoriesLabel || 'Categorias'}
                </p>
                <p className="m-0 mt-5 text-[clamp(1.75rem,2.6vw,2.25rem)] font-normal leading-none">
                  {mega.title || mega.label}
                </p>
                <ul className="m-0 mt-8 flex list-none flex-col gap-1 p-0">
                  {categories.map((cat, i) => (
                    <li key={i}>
                      <button
                        aria-pressed={current === cat}
                        className={cn(
                          'group flex h-12 w-full cursor-pointer items-center justify-between rounded-lg border border-transparent px-4 text-left text-sm font-bold transition-colors hover:text-[var(--button-accent-bg)]',
                          current === cat && 'border-navy-900 hover:text-navy-900',
                        )}
                        onClick={() => setCategory(i)}
                        type="button"
                      >
                        {cat.label}
                        <ArrowRight aria-hidden className="size-4" />
                      </button>
                    </li>
                  ))}
                </ul>
                {mega.enableFooterLink && mega.footerLink && (
                  <CMSLink
                    {...mega.footerLink}
                    appearance="accent"
                    className="mt-auto h-12 w-full justify-between rounded-lg px-4 text-sm font-bold"
                  >
                    <ArrowRight aria-hidden className="size-4" />
                  </CMSLink>
                )}
              </div>

              <div className="px-5 py-6">
                {current && (
                  <div
                    className="animate-in fade-in slide-in-from-bottom-1 duration-300 motion-reduce:animate-none"
                    key={`${shown}-${category}`}
                  >
                    <p className="m-0 text-sm text-navy-900/40">{current.label}</p>
                    <ul className="m-0 mt-5 grid list-none grid-cols-2 gap-x-6 gap-y-7 p-0">
                      {(current.items ?? []).map((entry, i) => (
                        <li data-track-label={entry.link?.label} key={i}>
                          <CMSLink
                            {...entry.link}
                            appearance="inline"
                            className="group flex items-start gap-4"
                            label={null}
                          >
                            <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-navy-900/[0.06] text-navy-900 transition-colors group-hover:bg-brand-blue group-hover:text-white group-focus-visible:bg-brand-blue group-focus-visible:text-white">
                              <Icon className="size-5" name={entry.icon ?? undefined} />
                            </span>
                            <span className="block">
                              <span className="block text-sm font-bold transition-colors group-hover:text-brand-blue group-focus-visible:text-brand-blue">
                                {entry.link?.label}
                              </span>
                              {entry.description && (
                                <span className="mt-1 block max-w-[17rem] text-sm leading-snug text-navy-900/70">
                                  {entry.description}
                                </span>
                              )}
                            </span>
                          </CMSLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {promo && (
                <div
                  data-track-label={promo.title}
                  className="group/promo relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-[1.25rem] bg-gradient-to-b from-[var(--menu-promo-from,#0044cc)] to-[var(--menu-promo-to,#003299)] p-6 text-white"
                >
                  {promo.image && typeof promo.image === 'object' && (
                    <Media
                      imgClassName="absolute inset-0 -z-10 size-full object-cover"
                      resource={promo.image}
                      size="600px"
                    />
                  )}
                  <span className="absolute -z-10 left-6 top-6 flex size-[4.25rem] items-center justify-center rounded-xl bg-white/15">
                    <Icon className="size-7" name={promo.icon ?? undefined} />
                  </span>
                  <div>
                    <p className="m-0 text-lg font-normal">{promo.title}</p>
                    {promo.description && (
                      <div className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-500 ease-out group-hover/promo:grid-rows-[1fr] group-hover/promo:opacity-100 group-focus-within/promo:grid-rows-[1fr] group-focus-within/promo:opacity-100 motion-reduce:transition-none">
                        <p className="m-0 mt-0 overflow-hidden text-sm leading-snug text-white/85">
                          <span className="block pt-2">{promo.description}</span>
                        </p>
                      </div>
                    )}
                    {promo.link && (
                      <CMSLink
                        {...promo.link}
                        appearance="inline"
                        className="mt-5 inline-flex h-11 items-center gap-2 rounded-full border border-white/25 px-5 after:absolute after:inset-0 after:content-[''] after:rounded-[1.25rem] text-sm font-semibold transition-colors group-hover/promo:border-white group-hover/promo:shadow-[inset_0_0_0_1px_#fff] group-focus-within/promo:border-white group-focus-within/promo:shadow-[inset_0_0_0_1px_#fff] hover:bg-white/10"
                      >
                        <ArrowRight aria-hidden className="size-4" />
                      </CMSLink>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {open && (
          <nav
            aria-label="Principal"
            className="pointer-events-auto absolute inset-x-0 top-full mt-2 max-h-[80vh] overflow-y-auto rounded-2xl border border-black/10 bg-white px-6 pb-4 pt-2 text-navy-900 shadow-lg header-dark:border-transparent header-dark:bg-navy-900 header-dark:text-white lg:hidden"
            id={`${rootId}-mobile`}
          >
            <ul className="flex flex-col">
              {items.map((item, i) => (
                <li key={i}>
                  {item.kind === 'mega' ? (
                    <details className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-base font-medium [&::-webkit-details-marker]:hidden">
                        {item.mega?.label}
                        <ChevronDown aria-hidden className="size-4" />
                      </summary>
                      <div className="pb-2 pl-3">
                        {(item.mega?.categories ?? []).map((cat, j) => (
                          <div className="mb-3" key={j}>
                            <p className="m-0 text-xs opacity-60">{cat.label}</p>
                            <ul className="m-0 list-none p-0">
                              {(cat.items ?? []).map((entry, k) => (
                                <li key={k}>
                                  <CMSLink
                                    {...entry.link}
                                    appearance="inline"
                                    className="block py-2 text-sm font-medium"
                                  />
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                        {item.mega?.enableFooterLink && item.mega.footerLink && (
                          <CMSLink
                            {...item.mega.footerLink}
                            appearance="inline"
                            className="block py-2 text-sm font-bold"
                          />
                        )}
                      </div>
                    </details>
                  ) : (
                    <CMSLink
                      {...item.link}
                      appearance="inline"
                      className="block py-3 text-base font-medium"
                    />
                  )}
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  )
}
