import React from 'react'

import type { BenefitsBlock as Props } from '@/payload-types'

import { CtaButton } from '@/components/CtaButton'
import { Icon } from '@/components/Icon'
import { Media } from '@/components/Media'
import { SectionIntro } from '@/components/SectionIntro'
import { cn } from '@/utilities/ui'

import { BenefitsRow } from './Row'

type Item = NonNullable<Props['items']>[number]

const tones: Record<NonNullable<Item['tone']>, { card: string; text: string; icon: string }> = {
  white: { card: 'bg-white text-navy-900', text: 'text-navy-900/75', icon: 'bg-lilac-100' },
  grey: { card: 'bg-lilac-100 text-navy-900', text: 'text-navy-900/75', icon: 'bg-white' },
  blue: { card: 'bg-brand-blue text-white', text: 'text-white', icon: 'bg-white/25' },
  navy: { card: 'bg-[#112156] text-white', text: 'text-white', icon: 'bg-white/20' },
  dark: { card: 'bg-navy-950 text-white', text: 'text-white', icon: 'bg-white/20' },
}

const IconSquare: React.FC<{ name?: string | null; className: string }> = ({ name, className }) =>
  name ? (
    <span className={cn('flex size-14 items-center justify-center rounded-[0.5rem]', className)}>
      <Icon className="size-5" name={name} />
    </span>
  ) : null

const TallCard: React.FC<{ item: Item }> = ({ item }) => {
  const tone = tones[item.tone ?? 'white']
  const image = item.image && typeof item.image === 'object' ? item.image : null

  return (
    <article
      className={cn(
        'relative isolate flex h-full min-h-[15rem] flex-col justify-between gap-6 overflow-hidden rounded-[1.25rem] p-5 lg:min-h-[21.1875rem]',
        tone.card,
      )}
    >
      {image && (
        <div
          className={cn(
            'absolute inset-0 -z-10',
            // The statement of the grey card keeps a margin on wide, short cards.
            item.tone === 'grey' && 'max-lg:inset-x-[15%]',
          )}
        >
          <Media
            alt=""
            fill
            imgClassName={cn(
              'object-cover lg:object-top',
              // Phones show the cards wide and short: photos keep the top of the subject.
              'object-[center_15%]',
            )}
            resource={image}
            size="(min-width: 1024px) 270px, (min-width: 768px) 50vw, 100vw"
          />
          {item.tone === 'dark' && (
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-[#071c4d]/70 via-[#071c4d]/25 max-lg:from-[#071c4d]/55 max-lg:via-[#071c4d]/15 via-55% to-transparent"
            />
          )}
        </div>
      )}
      <IconSquare className={tone.icon} name={item.icon} />
      <div className="mt-auto">
        <h3 className="m-0 text-base font-bold leading-6 lg:text-xl lg:leading-7">{item.title}</h3>
        {item.text && (
          <p className={cn('m-0 mt-2 text-xs leading-5 lg:text-sm lg:leading-6', tone.text)}>
            {item.text}
          </p>
        )}
      </div>
    </article>
  )
}

const GridCard: React.FC<{ item: Item }> = ({ item }) => (
  <article className="flex h-full min-h-[9.1875rem] flex-col justify-between gap-3 rounded-[1.25rem] bg-white p-4 text-navy-900 md:min-h-[13rem] md:gap-4 md:p-5">
    <IconSquare className="bg-lilac-100 max-md:size-10" name={item.icon} />
    <div className="mt-auto">
      <h3 className="m-0 text-sm font-semibold leading-6 md:text-base">{item.title}</h3>
      {item.text && (
        <p className="m-0 text-xs leading-5 text-navy-900/75 md:text-sm md:leading-6">
          {item.text}
        </p>
      )}
    </div>
  </article>
)

export const BenefitsBlock: React.FC<Props> = ({
  layout,
  eyebrow,
  heading,
  items,
  enableLink,
  link,
  note,
}) => {
  if (!items?.length) return null
  const grid = layout === 'grid'

  return (
    <section className="bg-lilac-50 py-12 text-navy-900 lg:py-20">
      <div className="container">
        <SectionIntro
          className={cn(
            'mx-auto mb-8 text-center lg:mb-10',
            grid ? 'max-w-[40rem] max-md:mx-0 max-md:text-left' : 'max-lg:max-w-[19rem]',
          )}
          eyebrow={eyebrow}
          heading={heading}
          size={grid ? 'lg' : 'md'}
        />
        {grid ? (
          // Phones swipe the cards, from edge to edge of the screen.
          <ul
            aria-label="Condições"
            className="m-0 flex list-none gap-4 p-0 max-md:-mx-4 max-md:snap-x max-md:snap-mandatory max-md:scroll-px-4 max-md:overflow-x-auto max-md:px-4 max-md:[scrollbar-width:none] md:grid md:grid-cols-2 lg:grid-cols-3"
            tabIndex={0}
          >
            {items.map((item, i) => (
              <li
                className="max-md:w-[18.75rem] max-md:shrink-0 max-md:snap-start"
                key={item.id ?? i}
              >
                <GridCard item={item} />
              </li>
            ))}
          </ul>
        ) : (
          <BenefitsRow>
            {items.map((item, i) => (
              <TallCard item={item} key={item.id ?? i} />
            ))}
          </BenefitsRow>
        )}
        {enableLink && link && (
          <CtaButton className="mx-auto mt-8 flex max-md:w-full lg:mt-10" link={link} />
        )}
        {note && <p className="m-0 mt-6 text-center text-xs text-navy-900/60">{note}</p>}
      </div>
    </section>
  )
}
