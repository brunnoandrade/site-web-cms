'use client'

import React, { useEffect, useId, useRef, useState } from 'react'

import type { Media, TabsBlock } from '@/payload-types'

import { ArrowRightIcon } from '@/components/ArrowRightIcon'
import { Lines } from '@/components/Lines'
import { CMSLink } from '@/components/Link'
import { Picture } from '@/components/Picture'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import { cn } from '@/utilities/ui'

/**
 * Video of a tab: muted loop over the poster image. `query` is the screen it is for (desktop or
 * phone): the file is only requested the first time the tab is open on such a screen, so each
 * device downloads one video at most, and it plays only while the tab is visible. With "reduce
 * motion" on, the poster stays.
 */
const TabVideo: React.FC<{ src: string; active: boolean; query: string; className: string }> = ({
  src,
  active,
  query,
  className,
}) => {
  const ref = useRef<HTMLVideoElement>(null)
  const [armed, setArmed] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [fits, setFits] = useState(false)

  useEffect(() => {
    const screen = window.matchMedia(query)
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setFits(screen.matches && !motion.matches)
    update()
    screen.addEventListener('change', update)
    motion.addEventListener('change', update)
    return () => {
      screen.removeEventListener('change', update)
      motion.removeEventListener('change', update)
    }
  }, [query])

  useEffect(() => {
    const video = ref.current
    if (active && fits) {
      setArmed(true)
      video?.play().catch(() => undefined)
    } else if (video) {
      video.pause()
      video.currentTime = 0
      setPlaying(false)
    }
  }, [active, fits, armed])

  return (
    <video
      aria-hidden
      className={cn(
        'absolute inset-0 size-full object-cover object-center transition-opacity duration-500',
        className,
        playing ? 'opacity-100' : 'opacity-0',
      )}
      loop
      muted
      onPlaying={() => setPlaying(true)}
      playsInline
      preload="none"
      ref={ref}
      src={armed ? src : undefined}
      tabIndex={-1}
    />
  )
}

/**
 * Tabs (WAI-ARIA tablist: arrows, Home and End move between them). All panels stay in the HTML,
 * only the active one is visible. The text and button sit over the image on desktop and below it
 * on phones.
 */
const urlOf = (media: Media | number | null | undefined) =>
  typeof media === 'object' && media?.url ? getMediaUrl(media.url, media.updatedAt) : null

export const TabsClient: React.FC<{
  tabs: NonNullable<TabsBlock['tabs']>
  label?: string | null
}> = ({ tabs, label }) => {
  const [active, setActive] = useState(0)
  const id = useId()
  const buttons = useRef<(HTMLButtonElement | null)[]>([])

  const move = (next: number) => {
    const index = (next + tabs.length) % tabs.length
    setActive(index)
    buttons.current[index]?.focus()
  }
  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowRight') move(active + 1)
    else if (event.key === 'ArrowLeft') move(active - 1)
    else if (event.key === 'Home') move(0)
    else if (event.key === 'End') move(tabs.length - 1)
    else return
    event.preventDefault()
  }

  return (
    <div className="overflow-hidden rounded-[1.5rem] digio:rounded-[1.25rem] bg-navy-950 pt-8 digio:max-lg:pt-6 lg:rounded-[2.5rem] digio:lg:rounded-[2rem] lg:pt-10">
      {tabs.length > 1 && (
        <div
          aria-label={label || 'Produtos'}
          className="mx-auto flex w-fit gap-2 rounded-full bg-white/35 p-1"
          onKeyDown={onKeyDown}
          role="tablist"
        >
          {tabs.map((tab, i) => (
            <button
              aria-controls={`${id}-panel-${i}`}
              aria-selected={i === active}
              className={cn(
                // Selected: white pill. Hover / pressed (selected or not): translucent pill, white text.
                'h-11 rounded-full px-5 text-sm font-semibold transition-colors duration-200 hover:bg-white/25 hover:text-white active:bg-white/25 active:text-white digio:max-lg:text-xs',
                i === active ? 'bg-white text-navy-900' : 'text-white',
              )}
              id={`${id}-tab-${i}`}
              key={tab.id ?? i}
              onClick={() => setActive(i)}
              ref={(el) => {
                buttons.current[i] = el
              }}
              role="tab"
              tabIndex={i === active ? 0 : -1}
              type="button"
            >
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {tabs.map((tab, i) => {
        const desktopVideo = urlOf(tab.video as Media | number | null | undefined)
        const mobileVideo = urlOf(tab.videoMobile as Media | number | null | undefined)

        return (
          <div
            aria-labelledby={`${id}-tab-${i}`}
            hidden={i !== active}
            id={`${id}-panel-${i}`}
            key={tab.id ?? i}
            role="tabpanel"
          >
            <h2
              className={cn(
                'mx-auto mt-6 max-w-[45rem] px-4 text-center text-[1.75rem] font-normal leading-[1.2] lg:text-[3rem] lg:leading-[1.15] digio:ds-display-4 digio:max-lg:leading-8 motion-safe:animate-[tab-fade_900ms_ease-out_both]',
                (desktopVideo || mobileVideo) && 'relative z-10',
              )}
            >
              <Lines highlightClassName="font-bold" text={tab.heading} />
            </h2>

            <div
              className={cn(
                'relative mt-4 lg:mt-2',
                // Phone video (vertical, 9:16): the area has its proportion and the text goes over it.
                mobileVideo &&
                  'max-lg:mt-2 max-lg:aspect-[9/16] max-lg:[mask-image:linear-gradient(to_bottom,transparent,black_6%)]',
                // Desktop video: at most 16:9 (as the video) and at most one screen tall (the sides are cropped); starts behind the title.
                desktopVideo &&
                  'lg:-mt-[8.25rem] lg:h-[max(32rem,min(56.25vw,calc(100svh-6rem),54rem))] lg:[mask-image:linear-gradient(to_bottom,transparent,black_8%,black_100%)]',
              )}
            >
              <Picture
                alt=""
                breakpoint={1024}
                className={cn(
                  'w-full object-cover object-top',
                  mobileVideo
                    ? 'h-full'
                    : 'h-[18rem] [mask-image:linear-gradient(to_bottom,transparent,black_8%,black_85%,transparent)]',
                  desktopVideo
                    ? 'lg:h-full lg:object-center lg:[mask-image:none]'
                    : 'lg:h-[27.8rem] lg:[mask-image:linear-gradient(to_bottom,transparent,black_8%,black_100%)]',
                )}
                image={tab.image}
                loading={i === 0 ? 'eager' : 'lazy'}
                mobile={tab.imageMobile}
                sizes="100vw"
              />
              {desktopVideo && (
                <TabVideo
                  active={i === active}
                  className="max-lg:hidden"
                  query="(min-width: 1024px)"
                  src={desktopVideo}
                />
              )}
              {mobileVideo && (
                <TabVideo
                  active={i === active}
                  className="lg:hidden"
                  query="(max-width: 1023px)"
                  src={mobileVideo}
                />
              )}
              <div
                className={cn(
                  'container flex flex-col items-center gap-6 pb-8 pt-6 text-center lg:absolute lg:inset-x-0 lg:bottom-0 lg:pb-10 lg:pt-0 digio:max-lg:pb-4',
                  mobileVideo && 'max-lg:absolute max-lg:inset-x-0 max-lg:bottom-0 max-lg:pt-0',
                )}
              >
                {tab.text && (
                  <p className="max-w-[32rem] text-sm font-medium motion-safe:animate-[tab-fade_900ms_ease-out_200ms_both] lg:text-base">
                    {tab.text}
                  </p>
                )}
                {tab.enableLink && tab.link && (
                  <CMSLink
                    {...tab.link}
                    appearance="accent"
                    className="max-lg:w-full motion-safe:animate-[tab-fade_900ms_ease-out_400ms_both]"
                    size="lg"
                  >
                    <ArrowRightIcon className="size-[15px]" />
                  </CMSLink>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
