import React from 'react'

import type { PhotoBannerBlock as Props } from '@/payload-types'

import { CtaButton } from '@/components/CtaButton'
import { Icon } from '@/components/Icon'
import { Lines } from '@/components/Lines'
import { Media } from '@/components/Media'

export const PhotoBannerBlock: React.FC<Props> = ({
  eyebrow,
  heading,
  text,
  image,
  items,
  enableLink,
  link,
}) => (
  <div className="bg-lilac-50">
    <section className="relative isolate flex flex-col overflow-hidden rounded-[1.25rem] bg-[#142461] text-white lg:bg-navy-950 lg:min-h-[max(40rem,min(66.64vw,54rem))] lg:rounded-[2rem]">
      {image && typeof image === 'object' && (
        <div className="relative h-[24.625rem] w-full lg:absolute lg:inset-0 lg:-z-20 lg:h-auto">
          <Media
            fill
            imgClassName="object-cover max-md:object-[25%_top]"
            quality={100}
            resource={image}
            size="(max-width: 767px) 600px, 100vw"
          />
          {/* Phones: the picture fades into the panel, under the title. */}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-[#142461] via-[#142461]/55 via-35% to-transparent to-75% lg:hidden"
          />
        </div>
      )}
      {/* Shades behind the title (top left) and the highlights (bottom right). */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 max-lg:hidden bg-[radial-gradient(ellipse_60%_55%_at_0%_0%,rgba(4,9,28,0.65),transparent_100%),radial-gradient(ellipse_70%_75%_at_100%_100%,rgba(4,9,28,0.85),transparent_100%)]"
      />
      <div className="container relative flex flex-1 flex-col justify-between gap-6 pb-4 max-lg:-mt-[9.75rem] lg:gap-8 lg:py-20">
        <div className="lg:max-w-[26rem]">
          {eyebrow && (
            <p className="m-0 inline-block rounded-full bg-white/20 px-3 py-1 text-sm font-semibold lg:text-base">
              {eyebrow}
            </p>
          )}
          <h2 className="m-0 mt-4 text-[1.75rem] font-medium leading-[1.2] tracking-[-0.03em] lg:text-[3rem] lg:leading-[3.5rem]">
            <Lines breakClassName="max-lg:hidden" highlightClassName="font-bold" text={heading} />
          </h2>
          {text && (
            <p className="m-0 mt-4 text-sm font-semibold leading-5 lg:text-base lg:leading-6">
              {text}
            </p>
          )}
        </div>
        <div className="lg:ml-auto lg:w-[28.75rem]">
          {items && items.length > 0 && (
            <ul className="m-0 list-none p-0">
              {items.map((item, i) => (
                <li
                  className="flex items-center gap-5 border-b border-white/20 py-4 max-lg:first:border-t"
                  key={item.id ?? i}
                >
                  {item.icon && (
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-[0.5rem] bg-white/20">
                      <Icon className="size-5" name={item.icon} />
                    </span>
                  )}
                  <div>
                    <h3 className="m-0 text-sm font-semibold leading-5 lg:text-base lg:leading-6">
                      {item.title}
                    </h3>
                    {item.text && (
                      <p className="m-0 text-xs leading-5 text-white/90 lg:text-sm lg:leading-6">
                        {item.text}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
          {enableLink && link && (
            <CtaButton className="mt-6 max-lg:mt-4 max-lg:w-full" link={link} />
          )}
        </div>
      </div>
    </section>
  </div>
)
