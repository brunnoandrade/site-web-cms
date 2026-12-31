import React from 'react'

import type { Media as MediaType, VideoStepsBlock as Props } from '@/payload-types'

import { ArrowRightIcon } from '@/components/ArrowRightIcon'
import { Icon } from '@/components/Icon'
import { Lines } from '@/components/Lines'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import { SocialIcon } from '@/layouts/digio/SocialIcon'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import { cn } from '@/utilities/ui'

import { VideoStepsMedia } from './Media'

const urlOf = (media: MediaType | number | null | undefined) =>
  typeof media === 'object' && media?.url ? getMediaUrl(media.url, media.updatedAt) : null

export const VideoStepsBlock: React.FC<Props> = ({
  eyebrow,
  heading,
  image,
  video,
  steps,
  enableLink,
  link,
  mobileImage,
  mobileVideo,
  mobileText,
  mobileLabel,
}) => {
  const whatsapp = /wa\.me|whatsapp\.com/.test(link?.url ?? '')
  const phoneImage = typeof mobileImage === 'object' ? mobileImage : null
  const phoneText = mobileText || null
  const button = enableLink && link ? link : null

  return (
    <div className="bg-lilac-50 px-0 py-2 lg:px-2">
      {/* Desktop height: the design proportion (1280×853), at most one screen and 54rem. */}
      <section className="relative isolate flex flex-col overflow-hidden rounded-[1.5rem] bg-[var(--video-steps-bg,var(--color-navy-950))] text-white digio:rounded-[1.25rem] lg:mx-auto lg:block lg:h-[max(40rem,min(66.64vw,calc(100svh-6rem),54rem))] lg:max-w-[120rem] lg:rounded-[2.5rem] digio:lg:rounded-[2rem]">
        <div className="container pt-10 text-center lg:relative lg:z-10 lg:pt-[3.75rem] lg:text-left">
          {eyebrow && (
            <p className="m-0 inline-block rounded-full bg-white/20 px-3 py-1 text-sm font-semibold lg:text-base">
              {eyebrow}
            </p>
          )}
          <h2 className="m-0 mt-4 text-[1.75rem] font-normal leading-[1.2] lg:mt-5 lg:max-w-[26rem] lg:text-[3rem] lg:leading-[1.15] digio:ds-display-4">
            <Lines breakClassName="max-lg:hidden" highlightClassName="font-bold" text={heading} />
          </h2>
        </div>

        {phoneImage && (
          <VideoStepsMedia
            className="relative mt-4 aspect-square w-full lg:hidden"
            phone
            poster={
              <Media alt="" fill imgClassName="object-cover" resource={phoneImage} size="100vw" />
            }
            video={urlOf(mobileVideo)}
          />
        )}
        <VideoStepsMedia
          className={cn(
            'relative mt-4 aspect-[4/3] w-full lg:absolute lg:inset-0 lg:mt-0 lg:aspect-auto',
            phoneImage && 'max-lg:hidden',
          )}
          poster={
            typeof image === 'object' && (
              <Media
                alt=""
                fill
                imgClassName="object-cover max-lg:object-[62%_50%]"
                quality={100}
                resource={image}
                size="(min-width: 1024px) 120vw, 100vw"
              />
            )
          }
          video={urlOf(video as MediaType | number | null | undefined)}
        />

        {phoneText && (
          <p className="m-0 mt-4 px-6 text-center text-sm font-semibold leading-5 lg:hidden">
            {phoneText}
          </p>
        )}

        <div className="container pb-6 lg:absolute lg:inset-x-0 lg:bottom-0 lg:z-10 lg:flex lg:justify-end lg:pb-[4.25rem]">
          <div className="lg:w-[22.8125rem]">
            {steps && steps.length > 0 && (
              <ol className={cn('m-0 list-none p-0', phoneText && 'max-lg:hidden')}>
                {steps.map((step, i) => (
                  <li
                    className="flex items-center gap-5 border-b border-white/20 py-4 last:border-b-0"
                    key={step.id ?? i}
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/20">
                      <Icon className="size-5" solid name={step.icon ?? undefined} />
                    </span>
                    <p className="m-0 text-sm font-semibold leading-6 lg:text-base">
                      <Lines text={step.text} />
                    </p>
                  </li>
                ))}
              </ol>
            )}
            {button && (
              <CMSLink
                {...button}
                appearance="accent"
                className={cn(
                  'mt-6 w-full lg:w-fit digio:hover:bg-navy-800 digio:[&_svg]:order-first',
                  mobileLabel && 'max-lg:hidden',
                )}
                size="lg"
              >
                {whatsapp && <SocialIcon className="size-5" network="whatsapp" />}
              </CMSLink>
            )}
            {button && mobileLabel && (
              <CMSLink
                {...button}
                appearance="accent"
                className="mt-4 w-full lg:hidden"
                label={mobileLabel}
                size="lg"
              >
                <ArrowRightIcon className="size-[15px]" />
              </CMSLink>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
