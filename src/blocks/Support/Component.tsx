import React from 'react'

import type { SupportBlock as Props } from '@/payload-types'

import { CtaButton } from '@/components/CtaButton'
import { Icon } from '@/components/Icon'
import { Lines } from '@/components/Lines'
import { CMSLink } from '@/components/Link'
import { SocialIcon } from '@/layouts/digio/SocialIcon'
import { cn } from '@/utilities/ui'

const square = 'flex size-10 shrink-0 items-center justify-center rounded-[0.5rem] bg-white/20'

const Access: React.FC<{ link: React.ComponentProps<typeof CMSLink> }> = ({ link }) => (
  <CMSLink
    {...link}
    appearance="inline"
    className="ml-auto inline-flex h-10 shrink-0 items-center rounded-full bg-white/20 px-3 text-xs font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-navy-900 focus-visible:bg-white focus-visible:text-navy-900"
  />
)

/** Phone numbers dial on touch; other values are plain text. */
const Value: React.FC<{ value: string }> = ({ value }) =>
  /^[\d\s()+-]{8,}$/.test(value) ? (
    <a className="whitespace-nowrap hover:underline" href={`tel:${value.replace(/[^\d+]/g, '')}`}>
      {value}
    </a>
  ) : (
    <>{value}</>
  )

export const SupportBlock: React.FC<Props> = ({
  eyebrow,
  heading,
  text,
  highlight,
  enableLink,
  link,
  channels,
}) => (
  <div className="bg-lilac-50">
    <section className="relative isolate overflow-hidden rounded-[1.25rem] bg-navy-900 py-12 text-white lg:rounded-[2rem] lg:py-20">
      {/* Blue light rising from the bottom left (decorative). */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_64%_54%_at_26%_104%,rgba(214,230,255,0.95)_0%,color-mix(in_srgb,var(--color-brand-blue)_94%,transparent)_46%,transparent_100%)]"
      />
      <div className="container grid items-start gap-4 lg:gap-10 lg:grid-cols-[464fr_556fr] lg:gap-x-[6.75rem]">
        <div>
          {eyebrow && <p className="m-0 mb-2 text-sm font-semibold lg:text-base">{eyebrow}</p>}
          <h2 className="m-0 text-[1.75rem] font-medium leading-[1.2] tracking-[-0.03em] lg:text-[3rem] lg:leading-[3.5rem]">
            <Lines breakClassName="max-lg:hidden" highlightClassName="font-bold" text={heading} />
          </h2>
          {text && <p className="m-0 mt-6 text-sm font-semibold leading-6 lg:text-base">{text}</p>}
          {highlight?.title && (
            // Phones show it as one more card, all of it a link (the button below is for desktop).
            <div className="relative mt-6 flex items-center gap-5 rounded-[1.25rem] bg-white/20 p-4 lg:mt-10 lg:bg-transparent lg:p-0">
              <span className={square}>
                {/whatsapp/i.test(highlight.title) ? (
                  <SocialIcon className="size-5" network="whatsapp" />
                ) : (
                  <Icon className="size-5" name="smartphone" />
                )}
              </span>
              <div>
                <p className="m-0 text-base font-semibold leading-6">{highlight.title}</p>
                {highlight.text && (
                  <p className="m-0 text-xs leading-5 lg:text-sm lg:leading-6">{highlight.text}</p>
                )}
              </div>
              {highlight.url ? (
                <a
                  aria-label={highlight.title}
                  className="absolute inset-0 rounded-[1.25rem]"
                  href={highlight.url}
                  rel="noopener noreferrer"
                  target="_blank"
                />
              ) : (
                enableLink &&
                link && (
                  <CMSLink
                    {...link}
                    appearance="inline"
                    className="absolute inset-0 rounded-[1.25rem] text-[0px] lg:hidden"
                  />
                )
              )}
            </div>
          )}
          {enableLink && link && (
            <CtaButton
              arrowOnly
              className={cn(
                'mt-10 rounded-full max-lg:w-full',
                highlight?.title && 'max-lg:hidden',
              )}
              link={link}
            />
          )}
        </div>
        <ul className="m-0 flex list-none flex-col gap-4 p-0">
          {(channels ?? []).map((channel, i) => (
            <li className="rounded-[1.25rem] bg-white/20 p-4 lg:p-5" key={channel.id ?? i}>
              <div className="flex items-center gap-5">
                {channel.icon && (
                  <span className={square}>
                    <Icon className="size-5" name={channel.icon} />
                  </span>
                )}
                <div className="min-w-0">
                  <h3 className="m-0 text-sm font-semibold leading-6 lg:text-base">
                    {channel.title}
                  </h3>
                  {channel.hours && (
                    <p className="m-0 text-xs leading-5 lg:text-sm lg:leading-6">{channel.hours}</p>
                  )}
                </div>
                {channel.enableLink && channel.link && <Access link={channel.link} />}
              </div>
              {channel.lines && channel.lines.length > 0 && (
                <ul className="m-0 mt-8 list-none divide-y divide-white/15 p-0">
                  {channel.lines.map((line, j) => (
                    <li
                      className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
                      key={line.id ?? j}
                    >
                      <div>
                        <p className="m-0 text-sm font-semibold leading-6 lg:text-base">
                          <Value value={line.value} />
                        </p>
                        {line.detail && (
                          <p className="m-0 text-xs leading-5 lg:text-sm lg:leading-6">
                            {line.detail}
                          </p>
                        )}
                      </div>
                      {line.enableLink && line.link && <Access link={line.link} />}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  </div>
)
