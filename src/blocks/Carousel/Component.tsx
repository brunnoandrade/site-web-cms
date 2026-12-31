import React from 'react'

import type { CarouselBlock as CarouselBlockProps } from '@/payload-types'

import { ArrowRightIcon } from '@/components/ArrowRightIcon'
import { Icon } from '@/components/Icon'
import { Lines } from '@/components/Lines'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import { coverWidth } from '@/utilities/imageSizes'
import { cn } from '@/utilities/ui'

import { CarouselScroller } from './Scroller'

export const CarouselBlock: React.FC<CarouselBlockProps> = ({
  heading,
  items,
  ariaLabel,
  prevLabel,
  nextLabel,
  showDescription,
}) => (
  <section className="section-spacing overflow-hidden bg-lilac-50 text-navy-900 digio:max-lg:py-10">
    {heading && (
      <h2 className="container mb-6 text-center text-[1.75rem] font-normal leading-[1.2] tracking-tight lg:mb-8 lg:text-[3rem] digio:ds-display-4">
        <Lines highlightClassName="font-bold" text={heading} />
      </h2>
    )}
    <CarouselScroller labels={{ list: ariaLabel, prev: prevLabel, next: nextLabel }}>
      {(items ?? []).map((item, i) => {
        const dark = item.tone !== 'onLight'
        // A card with a subtitle keeps its description for hover, whatever the section says.
        const openDescription = showDescription && !item.subtitle
        return (
          <div
            className={cn(
              // Hover or keyboard focus on the card: the image zooms, the description opens and the
              // button gets a solid border (white on dark cards, the accent color on light ones).
              'group/card relative isolate flex h-[25rem] flex-col justify-end overflow-hidden rounded-3xl p-5 lg:h-[430px] lg:p-5',
              dark ? 'text-white' : 'text-navy-900',
              !item.image && 'bg-navy-900',
            )}
            data-track-action="card"
            data-track-label={item.title}
            key={item.id ?? i}
          >
            {item.image && typeof item.image === 'object' && (
              <Media
                fill
                imgClassName="object-cover object-top transition-transform duration-500 ease-out group-hover/card:scale-105 group-focus-within/card:scale-105 motion-reduce:transition-none"
                resource={item.image}
                // Card boxes: 365x430 on desktop, 300x400 below it.
                size={`(min-width: 1024px) ${coverWidth(item.image, 365, 430)}px, ${coverWidth(item.image, 300, 400)}px`}
              />
            )}
            {item.image && dark && (
              // Digio: shade behind the title and button of cards with white text (design).
              <div
                aria-hidden
                className="absolute inset-0 hidden bg-gradient-to-t from-navy-950/85 via-navy-950/15 via-45% to-transparent digio:block"
              />
            )}
            {item.icon && (
              <span
                className={cn(
                  'absolute left-5 top-5 flex size-14 items-center justify-center rounded-xl backdrop-blur',
                  dark ? 'bg-white/20' : 'bg-white/60',
                )}
              >
                <Icon className="size-5" solid name={item.icon} />
              </span>
            )}
            <div className="relative">
              <h3
                className={cn(
                  'text-2xl font-normal leading-tight digio:ds-heading-4',
                  showDescription && 'lg:!text-[2rem] lg:!font-medium lg:!leading-10',
                )}
              >
                {item.title}
              </h3>
              {item.subtitle && (
                <p
                  className={cn(
                    'm-0 whitespace-pre-line pt-2 text-sm font-semibold leading-5 lg:text-lg lg:leading-6',
                    dark ? 'text-white/80' : 'text-ink-700',
                  )}
                >
                  {item.subtitle}
                </p>
              )}
              {item.description && (
                <div
                  className={cn(
                    'grid',
                    openDescription
                      ? 'grid-rows-[1fr]'
                      : 'grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-500 ease-out group-hover/card:grid-rows-[1fr] group-hover/card:opacity-100 group-focus-within/card:grid-rows-[1fr] group-focus-within/card:opacity-100 motion-reduce:transition-none [@media(hover:none)]:grid-rows-[1fr] [@media(hover:none)]:opacity-100',
                  )}
                >
                  <p
                    className={cn(
                      'm-0 overflow-hidden text-sm leading-snug',
                      dark ? 'text-white/90' : 'text-ink-700',
                    )}
                  >
                    <span className={cn('block', openDescription ? 'lg:text-xl' : 'pt-2')}>
                      {item.description}
                    </span>
                  </p>
                </div>
              )}
              {item.link && (
                <CMSLink
                  {...item.link}
                  appearance="inline"
                  className={cn(
                    // The link covers the whole card (after:), as in the menu card.
                    "mt-5 inline-flex h-12 items-center gap-2 rounded-full border px-5 text-sm font-semibold digio:max-lg:text-xs transition-[color,border-color,box-shadow,background-color] duration-300 after:absolute after:inset-0 after:rounded-3xl after:content-['']",
                    dark
                      ? 'border-white/40 group-hover/card:border-white group-hover/card:shadow-[inset_0_0_0_1px_#fff] group-focus-within/card:border-white group-focus-within/card:shadow-[inset_0_0_0_1px_#fff]'
                      : 'border-navy-900/25 group-hover/card:border-[var(--button-accent-bg,var(--color-navy-900))] group-hover/card:text-[var(--button-accent-bg,var(--color-navy-900))] group-hover/card:shadow-[inset_0_0_0_1px_var(--button-accent-bg,var(--color-navy-900))] group-focus-within/card:border-[var(--button-accent-bg,var(--color-navy-900))] group-focus-within/card:text-[var(--button-accent-bg,var(--color-navy-900))] group-focus-within/card:shadow-[inset_0_0_0_1px_var(--button-accent-bg,var(--color-navy-900))]',
                  )}
                  label={null}
                >
                  {item.buttonLabel || 'Conhecer'}
                  <ArrowRightIcon className="size-[15px]" />
                </CMSLink>
              )}
            </div>
          </div>
        )
      })}
    </CarouselScroller>
  </section>
)
