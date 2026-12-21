import React from 'react'

import type { FinalCtaBlock as Props } from '@/payload-types'

import { ArrowRightIcon } from '@/components/ArrowRightIcon'
import { Lines } from '@/components/Lines'
import { CMSLink } from '@/components/Link'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import { cn } from '@/utilities/ui'

export const FinalCtaBlock: React.FC<Props> = ({ heading, text, link, watermark }) => {
  const hasButton = Boolean(link?.url || link?.reference)

  return (
    <section
      className={cn(
        'relative overflow-hidden pb-[11rem] pt-20 digio:max-lg:pb-24 text-center lg:pb-[22rem] lg:pt-28 digio:lg:pt-[8.25rem]',
        // Without the button the section keeps the height of the design.
        !hasButton && 'digio:lg:pb-[25.5rem]',
      )}
      // Eased (smootherstep) from light grey to the footer blue (#0047bd), so no band or step shows.
      style={{
        background:
          'var(--final-cta-bg, linear-gradient(to bottom, #f5f6f8 0%, #f5f6f8 30%, #f0f3f8 40%, #e1eaf6 47%, #c6d8f2 55%, #9bbceb 63%, #659de2 71%, #3279d6 79%, #0e5ac9 87%, #014cc3 94%, #0047bd 100%))',
      }}
    >
      <div className="container relative z-10">
        <h2 className="m-0 text-[2rem] font-normal leading-[1.1] text-navy-900 lg:text-[3.5rem] digio:ds-display-3">
          {/* A first line too long for phones is left to wrap by itself there. */}
          <Lines
            breakClassName={
              (heading?.split('\n')[0]?.length ?? 0) > 18 ? 'max-lg:hidden' : undefined
            }
            highlightClassName="font-bold"
            text={heading}
          />
        </h2>
        {text && (
          <p className="m-0 mt-4 text-base text-navy-900/80 digio:max-lg:mt-2 digio:max-lg:text-sm">
            {text}
          </p>
        )}
        {link && hasButton && (
          <CMSLink {...link} appearance="accent" className="mt-8 w-fit digio:max-lg:h-11" size="lg">
            <ArrowRightIcon className="size-[15px]" />
          </CMSLink>
        )}
      </div>
      {/* Brand watermark (decorative, all white): large, cropped by the bottom edge and fading into the footer. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        aria-hidden
        className="pointer-events-none absolute -bottom-[5rem] left-1/2 w-[92%] lg:w-[min(70rem,88%)] -translate-x-1/2 opacity-[0.28] digio:opacity-[0.16] [mask-image:linear-gradient(to_bottom,#000_0%,transparent_60%)] digio:max-lg:-bottom-[3.75rem] lg:-bottom-[11rem]"
        src={
          watermark && typeof watermark === 'object' && watermark.url
            ? getMediaUrl(watermark.url, watermark.updatedAt)
            : '/brand/logo-digio-branco.svg?v=2'
        }
      />
    </section>
  )
}
