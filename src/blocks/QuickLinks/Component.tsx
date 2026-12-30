import React from 'react'

import type { QuickLinksBlock as QuickLinksBlockProps } from '@/payload-types'

import { Icon } from '@/components/Icon'
import { CMSLink } from '@/components/Link'
import { documentPath, isSafeHref } from '@/routes'

import {
  QuickSearchButton,
  QuickSearchCovered,
  QuickSearchForm,
  QuickSearchPhoneRow,
  QuickSearchProvider,
} from './Search'

const pill =
  'inline-flex h-12 items-center gap-2 whitespace-nowrap border border-black/10 bg-white px-4 lg:max-xl:px-3 [&_svg]:shrink-0 text-xs max-lg:w-full max-lg:px-3 xl:text-sm font-semibold text-navy-900 transition-[color,background-color,border-color,box-shadow] duration-200 hover:bg-lilac-50 max-lg:h-11 max-lg:rounded-lg lg:rounded-full digio:max-lg:h-10 digio:max-lg:rounded-[0.5rem] digio:max-lg:whitespace-normal digio:max-lg:leading-tight digio:max-lg:text-[0.625rem] digio:hover:border-[var(--button-accent-bg)] digio:hover:bg-white digio:hover:text-[var(--button-accent-active)] digio:hover:shadow-[inset_0_0_0_1px_var(--button-accent-bg)] digio:focus-visible:border-[var(--button-accent-bg)] digio:focus-visible:text-[var(--button-accent-active)]'

/**
 * "Do que você precisa?" bar. From 1024px it floats over the bottom of the hero (white panel with
 * pills on one row); on phones it is a plain section below it (title and search on top, shortcuts
 * in two columns).
 */
export const QuickLinksBlock: React.FC<
  QuickLinksBlockProps & { glow?: { from: string; to: string } }
> = ({
  glow,
  eyebrow,
  heading,
  items,
  enableSearch,
  faqSearch,
  helpBaseUrl,
  searchLink,
  searchPlaceholder,
}) => {
  const reference = searchLink?.type === 'reference' ? searchLink.reference : undefined
  const searchHref =
    reference && typeof reference.value === 'object' && reference.value.slug
      ? documentPath(reference.relationTo, reference.value)
      : searchLink?.url
  // The box submits to this address; only an allowed scheme is rendered.
  const searchAction = enableSearch && searchHref && isSafeHref(searchHref) ? searchHref : null
  // The help center box needs no destination: each suggestion has its own page.
  const showSearch = Boolean(enableSearch && (faqSearch || searchAction))

  const title = (
    <div>
      {eyebrow && (
        <p className="text-sm font-medium text-brand-blue lg:text-[0.9rem] digio:max-lg:text-xs">
          {eyebrow}
        </p>
      )}
      <h2 className="whitespace-nowrap text-xl font-medium leading-tight text-navy-900 lg:text-[1.4rem] digio:ds-heading-4">
        {heading}
      </h2>
    </div>
  )

  return (
    <section
      data-quick-links
      className="relative z-10 bg-white py-8 text-navy-900 lg:-mt-20 lg:bg-transparent lg:py-0"
    >
      {/* Desktop: the light page background starts a little under the top of the panel, with rounded corners. */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 top-6 rounded-t-[2.5rem] digio:rounded-t-[2rem] bg-lilac-50 max-lg:hidden"
      />
      <div className="container relative">
        {/* Shadow tinted with the hero colors: the hero image's bottom-left colour fading into its bottom-right one, blurred under the panel. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-[16%] -bottom-3 h-8 rounded-full opacity-80 blur-[24px] max-lg:hidden"
          style={{
            background: `linear-gradient(90deg, ${glow?.from ?? 'var(--color-brand-blue)'}, ${glow?.to ?? 'var(--quick-links-glow-to, #e5334b)'})`,
          }}
        />
        <QuickSearchProvider>
          <div className="relative lg:flex lg:items-center lg:justify-between lg:gap-4 xl:gap-8 lg:rounded-full lg:border lg:border-black/10 lg:bg-white lg:px-6 lg:py-6 xl:pl-10">
            {/* The title stays on screen while the search box is open. */}
            <div className="flex items-center justify-between gap-4 max-lg:mb-6">
              {title}
              {showSearch && (
                <div className="lg:hidden">
                  <QuickSearchButton layout="phone" />
                </div>
              )}
            </div>
            {/* Phones: the box opens in its own row, under the title. */}
            {showSearch && (
              <QuickSearchPhoneRow>
                <QuickSearchForm
                  action={faqSearch ? null : searchAction}
                  helpBaseUrl={helpBaseUrl}
                  layout="phone"
                  placeholder={searchPlaceholder}
                />
              </QuickSearchPhoneRow>
            )}
            {/* Desktop: it opens over the shortcuts. */}
            <div className="relative lg:flex lg:flex-1 lg:justify-end xl:ml-6">
              <QuickSearchCovered>
                <ul className="grid grid-cols-2 gap-3 digio:max-lg:gap-2 lg:flex lg:items-center lg:gap-2 xl:gap-3">
                  {(items ?? []).map((item, i) => (
                    <li key={item.id ?? i}>
                      <CMSLink {...item.link} appearance="inline" className={pill} label={null}>
                        <Icon className="size-3.5" solid name={item.icon ?? undefined} />
                        {item.label}
                      </CMSLink>
                    </li>
                  ))}
                  {showSearch && (
                    <li className="max-lg:hidden">
                      <QuickSearchButton layout="desktop" />
                    </li>
                  )}
                </ul>
              </QuickSearchCovered>
              {showSearch && (
                <QuickSearchForm
                  action={faqSearch ? null : searchAction}
                  helpBaseUrl={helpBaseUrl}
                  layout="desktop"
                  placeholder={searchPlaceholder}
                />
              )}
            </div>
          </div>
        </QuickSearchProvider>
      </div>
    </section>
  )
}
