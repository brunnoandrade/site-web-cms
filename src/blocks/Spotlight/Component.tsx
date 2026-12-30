import React from 'react'

import type { SpotlightBlock as Props } from '@/payload-types'

import { Icon } from '@/components/Icon'
import { Lines } from '@/components/Lines'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import { cn } from '@/utilities/ui'

/** Position of the art, shared by its two layers. */
const art =
  'pointer-events-none absolute left-1/2 top-6 w-[135%] -translate-x-1/2 md:w-full lg:top-0 lg:w-[min(82%,1100px)] digio:max-lg:top-12'

export const SpotlightBlock: React.FC<Props> = ({
  image,
  keepCircle,
  heading,
  features,
  text,
  enableLink,
  buttonIcon,
  link,
}) => (
  <div className="bg-lilac-50 lg:p-2">
    {/* Digio: never below 47rem, so on short laptop screens the heading starts below the logos art
        instead of over it. Desktop height: one screen at most, 16:9 at most, never above 54rem; width capped at 120rem
        (as the tabs section), so zooming out or a very large screen does not stretch it. */}
    <section className="relative isolate overflow-hidden rounded-[1.5rem] digio:rounded-[1.25rem] bg-[var(--spotlight-bg,var(--color-navy-900))] text-white lg:flex lg:mx-auto lg:h-[max(34rem,min(56.25vw,calc(100svh-6rem),54rem))] lg:max-w-[120rem] lg:rounded-[2.5rem] digio:lg:rounded-[2rem] digio:lg:h-[max(47rem,min(56.25vw,calc(100svh-6rem),54rem))]">
      {/* Blue glow over the art, so it lights the rings from the top (decorative). `screen` only
          adds light: the white logo and the white parts of the art stay white. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-[5] mix-blend-screen bg-[radial-gradient(ellipse_68%_66%_at_50%_0%,var(--spotlight-glow-core,rgba(180,208,255,0.85))_0%,var(--spotlight-glow-from,rgba(20,98,240,0.95))_30%,var(--spotlight-glow-to,rgba(14,72,200,0.5))_64%,transparent_100%)]"
      />
      {/* The art (pill, bubble and rings, with transparency) is one image, cut off at the top. Its
          outer rings fade into the background, so their color never shows as a patch. */}
      {image && typeof image === 'object' && (
        <>
          <div
            className={cn(
              art,
              '-z-10 [mask-image:radial-gradient(ellipse_50%_62%_at_50%_40%,#000_55%,transparent_100%)]',
            )}
          >
            <Media
              imgClassName="block h-auto w-full"
              quality={100}
              resource={image}
              size="1100px"
            />
          </div>
          {/* The white bubble again, above the glow: the red logo on it must not turn purple. */}
          {keepCircle !== false && (
            <div aria-hidden className={cn(art, '-z-[4] [clip-path:circle(10%_at_64.9%_40.5%)]')}>
              <Media
                alt=""
                imgClassName="block h-auto w-full"
                quality={100}
                resource={image}
                size="1100px"
              />
            </div>
          )}
        </>
      )}
      <div className="container flex flex-col justify-end gap-10 pb-10 pt-[max(21rem,52vw)] lg:min-h-0 lg:flex-1 lg:pb-12 lg:pt-14 digio:max-lg:pb-4 digio:max-lg:pt-[max(25rem,60vw)] digio:max-lg:text-center">
        <div className="grid items-end gap-8 digio:max-lg:gap-4 lg:grid-cols-[58%_1fr]">
          <h2 className="m-0 text-[2.25rem] font-normal leading-[1.05] lg:text-[3.5rem] digio:ds-display-3 digio:lg:!text-[3.5rem] digio:lg:!leading-[4.5rem] digio:max-lg:!text-[1.75rem] digio:max-lg:!leading-9 digio:max-lg:text-left">
            <Lines
              breakClassName={features?.length ? undefined : 'digio:max-lg:hidden'}
              highlightClassName="font-bold"
              text={heading}
            />
          </h2>
          {/* Phones: with a text filled in, it replaces the list of benefits. */}
          {features && features.length > 0 && text && (
            <p className="m-0 mt-4 text-xs font-medium leading-4 lg:hidden">{text}</p>
          )}
          {features && features.length > 0 ? (
            <ul
              className={cn(
                'm-0 flex w-full list-none flex-col p-0 text-left lg:max-w-[28.8125rem] lg:justify-self-end',
                text && 'max-lg:hidden',
              )}
            >
              {features.map(({ id, icon, title, text: featureText }) => (
                <li
                  className="flex items-center gap-5 py-4 last:pb-0 [&+li]:border-t [&+li]:border-white/20"
                  key={id ?? title}
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white/20 text-white">
                    <Icon className="size-5" solid name={icon || 'bar-chart'} />
                  </span>
                  <div>
                    <p className="m-0 text-base font-semibold leading-6">{title}</p>
                    {featureText && (
                      <p className="m-0 text-sm leading-6 text-white/85">{featureText}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="lg:max-w-[28rem]">
              {text && (
                <p className="m-0 text-sm font-medium leading-6 digio:max-lg:leading-5 lg:text-[0.9375rem]">
                  {text}
                </p>
              )}
              {enableLink && link && (
                <CMSLink
                  {...link}
                  appearance="accent"
                  className="mt-6 w-fit transition-colors duration-200 hover:bg-navy-950 digio:hover:bg-navy-900 digio:[&_svg]:order-first digio:max-lg:w-full"
                  size="lg"
                >
                  <Icon className="size-4" name={buttonIcon || 'smartphone'} />
                </CMSLink>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  </div>
)
