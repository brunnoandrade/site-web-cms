import React from 'react'

import type { AppPromoBlock as Props } from '@/payload-types'

import { ArrowRightIcon } from '@/components/ArrowRightIcon'
import { Icon } from '@/components/Icon'
import { Lines } from '@/components/Lines'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import { cn } from '@/utilities/ui'

const tones = {
  light: 'bg-lilac-100 text-navy-900',
  blue: 'bg-brand-blue text-white',
  white: 'bg-white text-navy-900',
}
/** Where each chip floats over the photo (top, left, bottom). */
const spots = ['left-[26%] top-[26%]', 'left-[14%] bottom-[16%]', 'right-[8%] bottom-[8%]']

export const AppPromoBlock: React.FC<Props> = ({
  image,
  chips,
  avatars,
  heading,
  features,
  enableLink,
  link,
}) => (
  <div className="bg-lilac-50">
    {/* Digio phones: avatars and title above the photo (`contents` + order), as in the design. */}
    <section className="container grid items-center gap-8 py-12 digio:max-lg:flex digio:max-lg:flex-col digio:max-lg:items-stretch digio:max-lg:gap-0 lg:grid-cols-[556px_1fr] lg:gap-[111px] lg:py-24 digio:lg:py-20">
      <div className="relative overflow-hidden rounded-3xl bg-lilac-100 lg:rounded-[2rem] digio:lg:rounded-[1.25rem] digio:max-lg:order-1 digio:max-lg:mt-6 digio:max-lg:[&_img]:aspect-[343/303] digio:max-lg:[&_img]:object-cover">
        {typeof image === 'object' && (
          <Media
            imgClassName="block h-auto w-full"
            quality={100}
            resource={image}
            size="(min-width: 1024px) 556px, 100vw"
          />
        )}
        {(chips ?? []).map((chip, i) => (
          <span
            className={cn(
              'absolute inline-flex items-center gap-3 rounded-2xl px-5 py-4 text-sm font-semibold shadow-sm lg:text-base',
              tones[chip.tone ?? 'light'],
              spots[i],
            )}
            key={chip.id ?? i}
          >
            <Icon className="size-5" name={chip.icon ?? undefined} />
            {chip.label}
          </span>
        ))}
      </div>

      <div className="digio:max-lg:contents">
        {avatars && typeof avatars === 'object' && (
          <Media
            imgClassName="mb-6 h-10 w-auto digio:max-lg:mb-5 digio:max-lg:h-8 digio:max-lg:self-start"
            quality={100}
            resource={avatars}
            size="336px"
          />
        )}
        <h2 className="m-0 text-[2rem] font-normal leading-[1.1] text-navy-900 lg:text-[3rem] digio:ds-display-4">
          <Lines highlightClassName="font-bold" text={heading} />
        </h2>
        {features && features.length > 0 && (
          <ul className="m-0 mt-8 list-none p-0 digio:max-lg:order-2 digio:max-lg:mt-6 lg:mt-12">
            {features.map((feature, i) => (
              <li
                className="flex items-start gap-4 border-b border-navy-900/10 py-4 first:pt-0"
                key={feature.id ?? i}
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-lilac-100 text-navy-900">
                  <Icon className="size-5" name={feature.icon ?? undefined} />
                </span>
                <div>
                  <p className="m-0 font-semibold text-navy-900 digio:max-lg:text-sm">
                    {feature.title}
                  </p>
                  {feature.text && (
                    <p className="m-0 mt-1 text-sm text-navy-900/70 digio:max-lg:text-xs digio:max-lg:leading-5">
                      {feature.text}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
        {enableLink && link && (
          <CMSLink
            {...link}
            appearance="accent"
            className="mt-8 w-fit digio:max-lg:order-3 digio:max-lg:mt-6 digio:max-lg:w-full"
            size="lg"
          >
            <ArrowRightIcon className="size-[15px]" />
          </CMSLink>
        )}
      </div>
    </section>
  </div>
)
