import React from 'react'

import type { Page } from '@/payload-types'

import { ArrowRightIcon } from '@/components/ArrowRightIcon'
import { CMSLink } from '@/components/Link'
import { Picture } from '@/components/Picture'
import RichText from '@/components/RichText'
import { cn } from '@/utilities/ui'

import {
  disclaimerLinkAppearance,
  disclaimerLinkClass,
  heroLinkAppearance,
  heroTextLinkClass,
} from '../linkAppearance'

/**
 * Digio hero: blue gradient band that runs under the fixed header. Photo as the background of the whole band, woman on the right (on top of
 * the text on phones), eyebrow, large title (regular weight, bold in the highlighted part), text,
 * a red CTA and an outline one, legal note.
 * The loan simulator is its own block (`loanSimulator`), placed right after the hero.
 */
export const BrandHero: React.FC<Page['hero']> = ({
  links,
  media,
  mediaMobile,
  richText,
  disclaimer,
  disclaimerLink,
  eyebrow,
  eyebrowStyle,
  headerTone,
  photoCover,
}) => {
  return (
    <section
      data-header-hero
      data-header-tone={headerTone ?? undefined}
      data-no-disclaimer={!disclaimer ? '' : undefined}
      data-hero="brand"
      className={cn(
        'relative -mt-24 overflow-hidden pt-[20rem] text-white digio:max-lg:pt-[20.375rem] lg:pt-[var(--hero-top,17.5rem)]',
        photoCover && 'digio:max-lg:pt-[18.9375rem]',
      )}
      data-photo-cover={photoCover ? '' : undefined}
      data-section-theme="navy"
      style={{
        background:
          'radial-gradient(70% 70% at 72% 28%, color-mix(in srgb, var(--color-brand-blue) 80%, white 0%) 0%, transparent 70%), linear-gradient(180deg, var(--color-navy-700) 0%, var(--color-navy-800) 55%, var(--color-navy-950) 100%)',
      }}
    >
      {media && (
        <div
          aria-hidden={false}
          className={cn(
            'absolute inset-x-0 top-0 h-[30rem] digio:max-lg:h-[36rem] [mask-image:linear-gradient(to_bottom,black_60%,transparent)] lg:bottom-0 lg:h-auto',
            photoCover
              ? 'digio:max-lg:h-[36.1875rem] lg:[mask-image:none]'
              : 'lg:left-auto lg:top-[-3rem] lg:right-0 lg:w-full lg:max-w-[1500px] lg:[mask-image:linear-gradient(to_right,transparent,black_16%)]',
          )}
        >
          <Picture
            alt=""
            // The wide photo also serves tablets: the phone crop is too tall for them.
            breakpoint={photoCover ? 768 : 1024}
            className={cn(
              'size-full select-none object-cover object-top',
              // Narrower screens move the subject to the right, away from the text.
              photoCover ? 'lg:object-[40%_top] xl:object-[62.5%_top]' : 'lg:object-right-top',
            )}
            draggable={false}
            image={media}
            mobile={mediaMobile}
            priority
            quality={100}
            // A covering photo is wider than the screen below 1920px.
            sizes={photoCover ? '(min-width: 768px) max(100vw, 1920px), 100vw' : '100vw'}
          />
        </div>
      )}

      <div className="container relative flex flex-col pb-12 digio:max-lg:pb-8 lg:pb-40 digio:lg:pb-[var(--hero-bottom,8.875rem)]">
        {/* Without the text above the title, the title keeps its place in the design. */}
        <div
          className={cn(
            'lg:max-w-[34rem]',
            !eyebrow && 'digio:lg:pt-10',
            photoCover && 'max-lg:[&_p]:font-semibold',
          )}
        >
          {eyebrow && (
            <p
              className={cn(
                'mb-2 text-base font-medium digio:max-lg:text-sm lg:mb-4',
                // Default (also for pages saved before the option): with the translucent background.
                eyebrowStyle !== 'plain' &&
                  'digio:w-fit digio:rounded-full digio:bg-white/20 digio:px-3 digio:py-1 digio:font-semibold',
              )}
            >
              {eyebrow}
            </p>
          )}
          {richText && (
            <RichText
              className="[&_h1]:text-[2.25rem] [&_h1]:font-normal [&_h1]:leading-[1.15] [&_h1]:tracking-tight lg:[&_h1]:text-[4rem] lg:[&_h1]:leading-[1.12] digio:[&_h1]:ds-display-3 digio:max-lg:[&_h1_br]:hidden [&_h1_strong]:font-bold [&_p]:mt-4 [&_p]:text-[0.9375rem] [&_p]:font-medium [&_p]:text-white lg:[&_p]:mt-6 lg:[&_p]:text-base digio:max-lg:[&_p]:text-sm digio:max-lg:[&_p]:leading-5"
              data={richText}
              enableGutter={false}
            />
          )}

          {Array.isArray(links) && links.length > 0 && (
            <ul className="mt-6 flex flex-wrap items-center gap-3 digio:max-lg:gap-2 lg:mt-8">
              {links.map(({ link }, i) => {
                // Padrão: red button; Contorno: outline button; Link: underlined text (the same for every position).
                const appearance = heroLinkAppearance(link.appearance, 'accent')
                const outline = appearance === 'outline'
                const text = appearance === 'inline'
                return (
                  <li key={i}>
                    <CMSLink
                      {...link}
                      appearance={appearance}
                      className={cn(
                        text
                          ? heroTextLinkClass
                          : 'max-lg:h-12 max-lg:px-4 max-lg:text-sm digio:max-lg:h-11 digio:max-lg:text-xs',
                        outline && '!border digio:border-white/35 digio:hover:border-white',
                      )}
                      size="lg"
                    >
                      {i === 0 && <ArrowRightIcon className="size-[15px]" />}
                    </CMSLink>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {disclaimer && (
          <p className="mt-6 text-xs leading-relaxed text-white/60 max-lg:text-center lg:max-w-[28rem] digio:max-lg:text-[0.625rem] digio:max-lg:leading-4">
            {disclaimer}
            {disclaimerLink?.label && (
              <>
                {' '}
                <CMSLink
                  {...disclaimerLink}
                  appearance={disclaimerLinkAppearance(disclaimerLink.appearance)}
                  className={disclaimerLinkClass(
                    disclaimerLink.appearance,
                    'font-semibold underline',
                  )}
                />
              </>
            )}
          </p>
        )}
      </div>
    </section>
  )
}
