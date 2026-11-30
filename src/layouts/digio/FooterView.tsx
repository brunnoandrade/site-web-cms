import type { Footer as FooterType } from '@/payload-types'

import Link from 'next/link'
import { ArrowRight, Plus } from 'lucide-react'
import React from 'react'

import { Lines } from '@/components/Lines'
import { CMSLink } from '@/components/Link'
import { Picture } from '@/components/Picture'
import { cn } from '@/utilities/ui'

import { BrandLogo } from './BrandLogo'
import { SocialIcon } from './SocialIcon'

type Column = NonNullable<FooterType['columns']>[number]
type Group = NonNullable<FooterType['serviceGroups']>[number]

const phoneHref = (phone: string) => `tel:${phone.replace(/\D/g, '')}`

/** Channels of a group: name and hours over a line, then phones and/or a link. */
const Channels: React.FC<{ group: Group }> = ({ group }) => {
  const items = group.items ?? []
  return (
    <div
      className={cn(
        'grid gap-x-8 gap-y-6 lg:gap-x-5 lg:max-xl:gap-x-4',
        items.length === 3 && 'lg:grid-cols-3',
        items.length === 2 && 'lg:grid-cols-2',
      )}
    >
      {items.map((item, i) => (
        <div key={item.id ?? i}>
          {(item.name || item.hours) && (
            <p className="m-0 flex flex-wrap items-baseline gap-x-2 border-white/40 text-sm leading-5 lg:h-[1.9375rem] lg:border-b lg:pb-2.5 lg:max-xl:text-[0.8125rem]">
              {item.name && <span className="whitespace-nowrap">{item.name}</span>}
              {item.hours && (
                <span className="whitespace-nowrap text-xs leading-5 text-white/60 lg:max-xl:text-[0.6875rem]">
                  {item.hours}
                </span>
              )}
            </p>
          )}
          <ul className="m-0 mt-3 list-none space-y-3 p-0 lg:mt-3.5 lg:space-y-4">
            {(item.lines ?? []).map((line, j) => (
              <li className={cn('text-xs leading-5', !line.label && 'lg:pt-1')} key={line.id ?? j}>
                {line.label && <span className="block">{line.label}</span>}
                <a
                  className="font-bold transition-colors hover:text-[var(--nav-hover,#40ede2)]"
                  href={phoneHref(line.phone)}
                >
                  {line.phone}
                </a>
              </li>
            ))}
          </ul>
          {item.linkLabel && item.linkUrl && (
            <a
              className="inline-flex items-center gap-1.5 text-xs font-bold leading-5 transition-colors lg:mt-1 hover:text-[var(--nav-hover,#40ede2)]"
              data-track-label={item.name || group.title}
              href={item.linkUrl}
              {...(/^https?:/.test(item.linkUrl)
                ? { rel: 'noopener noreferrer', target: '_blank' }
                : {})}
            >
              {item.linkLabel}
              <ArrowRight aria-hidden className="size-5" strokeWidth={1.75} />
            </a>
          )}
        </div>
      ))}
    </div>
  )
}

/**
 * Digio footer: blue gradient that continues the closing call to action, logo with social
 * icons, link columns, service channels (accordion on phones) and the legal line.
 */
export const FooterView: React.FC<{ data: Partial<FooterType> }> = ({ data: footerData }) => {
  const columns = footerData.columns ?? []
  const navItems = footerData.navItems ?? []
  const socials = footerData.socials ?? []
  const groups = footerData.serviceGroups ?? []

  // Columns marked "stack" go under the previous one on desktop (a `contents` wrapper keeps them
  // as plain grid cells on phones).
  const stacks: Column[][] = []
  for (const column of columns) {
    if (column.stack && stacks.length > 0) stacks[stacks.length - 1].push(column)
    else stacks.push([column])
  }

  return (
    <footer
      data-site-footer
      className="mt-auto bg-gradient-to-b from-[var(--footer-from,#0047bd)] to-navy-900 text-white"
    >
      <div className="container grid gap-10 pb-10 pt-12 lg:grid-cols-4 lg:gap-x-4 lg:pb-20 lg:pt-10">
        <div>
          <Link
            aria-label="Digio, página inicial"
            className="block w-fit"
            data-track-ignore
            href="/"
          >
            {footerData.logoMobile ? (
              <>
                <BrandLogo className="h-12 max-lg:hidden" image={footerData.logo} variant="white" />
                <BrandLogo
                  className="h-8 lg:hidden"
                  image={footerData.logoMobile}
                  variant="white"
                />
              </>
            ) : (
              <BrandLogo className="h-12 max-lg:h-8" image={footerData.logo} variant="white" />
            )}
          </Link>
          {socials.length > 0 && (
            <>
              <p className="m-0 mt-8 text-xs text-white/70 lg:mt-6 max-lg:text-[0.625rem]">
                {footerData.socialsTitle || 'Siga o Digio'}
              </p>
              <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0 lg:mt-4">
                {socials.map((social, i) => (
                  <li key={social.id ?? i}>
                    <a
                      aria-label={social.network}
                      className="block transition-colors hover:text-[var(--nav-hover,#40ede2)]"
                      href={social.url}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <SocialIcon className="size-6" network={social.network} />
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:col-span-3 lg:grid-cols-3 lg:gap-x-4">
          {stacks.map((stack, s) => (
            <div className="contents lg:flex lg:flex-col lg:gap-8" key={s}>
              {stack.map((column, i) => (
                <nav aria-label={column.title} key={column.id ?? i}>
                  <h2 className="m-0 mb-2 text-xs font-normal text-white/70 max-lg:mb-2 max-lg:text-[0.625rem]">
                    {column.title}
                  </h2>
                  <ul className="m-0 list-none p-0 leading-6">
                    {(column.links ?? []).map(({ link, image }, j) => (
                      <li key={j}>
                        {image && typeof image === 'object' ? (
                          // Image instead of text (store badge); the label is its alternative text.
                          <CMSLink
                            {...link}
                            appearance="inline"
                            className="my-1 block w-fit"
                            label={null}
                          >
                            <Picture alt={link.label} className="h-9 w-auto" image={image} />
                          </CMSLink>
                        ) : (
                          <CMSLink
                            {...link}
                            appearance="inline"
                            className="text-xs font-bold transition-colors hover:text-[var(--nav-hover,#40ede2)] max-lg:flex max-lg:min-h-6 max-lg:items-center max-lg:text-[0.625rem]"
                          />
                        )}
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          ))}
        </div>
      </div>

      {groups.length > 0 && (
        <div className="container grid pb-10 max-lg:pb-2 lg:grid-cols-4 lg:gap-x-4 lg:gap-y-20 lg:pb-[4.25rem]">
          {groups.map((group, i) => {
            const span = Math.min(3, (group.items ?? []).length)
            return (
              <React.Fragment key={group.id ?? i}>
                {/* Phones: accordion. */}
                <details className="group border-b border-white/25 py-5 lg:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-sm [&::-webkit-details-marker]:hidden">
                    {group.title}
                    <Plus
                      aria-hidden
                      className="size-5 transition-transform group-open:rotate-45"
                    />
                  </summary>
                  <div className="pt-4">
                    <Channels group={group} />
                  </div>
                </details>
                {/* Desktop: always open. */}
                <section
                  className={cn(
                    'hidden lg:block',
                    span === 3 && 'col-span-3',
                    span === 2 && 'col-span-2',
                  )}
                >
                  <h2 className="m-0 mb-[1.125rem] text-base font-semibold leading-6">
                    {group.title}
                  </h2>
                  <Channels group={group} />
                </section>
              </React.Fragment>
            )
          })}
        </div>
      )}

      <div className="container grid gap-6 pb-10 pt-4 text-xs text-white/60 lg:grid-cols-[7fr_auto_9fr] lg:items-end lg:gap-8 max-lg:text-[0.625rem]">
        <p className="m-0 max-w-[16rem] lg:max-w-[15rem]">{footerData.legalText}</p>
        <p className="m-0 lg:whitespace-nowrap">{footerData.address}</p>
        <div className="flex flex-wrap items-center gap-4 lg:justify-end">
          {navItems.map(({ link }, i) => (
            <CMSLink
              key={i}
              {...link}
              appearance="inline"
              className="transition-colors hover:text-[var(--nav-hover,#40ede2)]"
            />
          ))}
          {footerData.credit && (
            <p className="m-0 text-sm text-white lg:mb-2">
              <Lines highlightClassName="font-bold" text={footerData.credit} />
            </p>
          )}
        </div>
      </div>
    </footer>
  )
}
