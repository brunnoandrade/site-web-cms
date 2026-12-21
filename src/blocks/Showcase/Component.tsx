import { Plus } from 'lucide-react'
import React from 'react'

import type { ShowcaseBlock as ShowcaseBlockProps } from '@/payload-types'

import { ArrowRightIcon } from '@/components/ArrowRightIcon'
import { Icon } from '@/components/Icon'
import { Lines } from '@/components/Lines'
import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import { cn } from '@/utilities/ui'

import { ShowcaseTrack } from './Track'

type Item = NonNullable<ShowcaseBlockProps['items']>[number]

const colors: Record<NonNullable<Item['background']>, string> = {
  lilac: 'bg-lilac-100 text-navy-900',
  mist: 'bg-mist text-navy-900',
  navy: 'bg-navy-900 text-white',
  white: 'bg-white text-navy-900',
}

const Card: React.FC<{ item: Item; className: string; children: React.ReactNode }> = ({
  item,
  className,
  children,
}) =>
  item.enableLink && item.link ? (
    <CMSLink {...item.link} appearance="inline" className={cn('block', className)} label={null}>
      {children}
    </CMSLink>
  ) : (
    <div className={className}>{children}</div>
  )

/** Outline button shown on phones only (on desktop the whole card is the link). */
const MobileButton: React.FC<{ item: Item; className?: string }> = ({ item, className }) =>
  item.enableLink && item.link ? (
    <span
      className={cn(
        'mt-6 inline-flex h-12 items-center gap-2 rounded-lg border border-current px-5 text-sm font-semibold md:hidden digio:max-md:h-11 digio:max-md:rounded-full digio:max-md:text-xs',
        className,
      )}
    >
      {item.link.label || 'Conhecer'}
      <ArrowRightIcon className="size-[15px]" />
    </span>
  ) : null

/** Desktop hover button of the wide card: opens under the text as the card turns blue. */
const HoverButton: React.FC<{ item: Item }> = ({ item }) =>
  item.enableLink && item.link ? (
    <span className="hidden grid-rows-[0fr] opacity-0 transition-all duration-300 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100 md:grid">
      <span className="overflow-hidden">
        <span className="mt-8 inline-flex h-14 items-center gap-2 rounded-full border border-white px-6 text-base font-semibold text-white">
          {item.link.label || 'Conhecer'}
          <ArrowRightIcon className="size-[15px]" />
        </span>
      </span>
    </span>
  ) : null

/** Wide card: label and icon on top, large title and text at the bottom, image on the right. */
const WideCard: React.FC<{ item: Item }> = ({ item }) => (
  <Card
    className={cn(
      'group grid h-full overflow-hidden rounded-3xl md:min-h-[28rem] md:grid-cols-[1.09fr_1fr] lg:min-h-[34rem]',
      // Desktop hover: the card turns blue, the image gets a margin and the button shows.
      'md:transition-colors md:duration-300 md:hover:bg-[var(--card-hover-bg,var(--color-brand-blue))] md:hover:text-white md:focus-visible:bg-[var(--card-hover-bg,var(--color-brand-blue))] md:focus-visible:text-white',
      colors[item.background ?? 'lilac'],
      // Phones: image on top, navy card with white text (design).
      'max-md:bg-navy-900 max-md:text-white',
    )}
    item={item}
  >
    <div className="flex flex-col justify-between gap-6 p-6 md:min-h-[20rem] md:gap-10 md:p-10 digio:max-md:gap-4 digio:max-md:p-4">
      <div className="flex items-center justify-between text-sm font-medium digio:max-md:text-xs">
        <span className="transition-colors duration-300 max-md:text-white md:text-brand-blue md:group-hover:text-[var(--card-hover-eyebrow,var(--color-turquoise-400))] md:group-focus-visible:text-[var(--card-hover-eyebrow,var(--color-turquoise-400))]">
          {item.eyebrow}
        </span>
        <span className="flex size-10 items-center justify-center rounded-lg transition-colors duration-300 max-md:bg-white/15 md:-mr-3 md:group-hover:bg-white/20 md:group-focus-visible:bg-white/20">
          <Icon className="size-4" name={item.icon ?? undefined} />
        </span>
      </div>
      <div>
        <h3 className="text-[1.75rem] font-normal leading-[1.2] md:text-[2.5rem] digio:ds-heading-2 digio:lg:!text-[2.5rem] digio:lg:!leading-[3rem] digio:max-md:text-2xl digio:max-md:leading-7">
          <Lines text={item.title} />
        </h3>
        {item.text && (
          <p className="mt-4 text-sm font-medium opacity-90 md:mt-6 md:opacity-80 digio:lg:leading-6 digio:max-md:text-xs digio:max-md:leading-5">
            {item.text}
          </p>
        )}
        <MobileButton item={item} />
        <HoverButton item={item} />
      </div>
    </div>
    {item.image && typeof item.image === 'object' && (
      <div className="relative min-h-[18rem] digio:max-md:min-h-[20rem] overflow-hidden rounded-3xl max-md:order-first max-md:m-2 md:min-h-0 md:transition-[margin] md:duration-300 md:group-hover:m-4 md:group-focus-visible:m-4">
        <Media
          fill
          imgClassName="object-cover"
          resource={item.image}
          size="(min-width: 768px) 50vw, 100vw"
        />
      </div>
    )}
  </Card>
)

/**
 * Tall card: the image fills it, with the title on top. Desktop hover / focus: the image zooms in,
 * the text opens under the title and the label and round arrow slide up from the bottom. Without
 * hover (phones, touch screens) the text stays visible.
 */
const TallCard: React.FC<{ item: Item }> = ({ item }) => (
  <Card
    className={cn(
      'group relative isolate flex h-full min-h-[31.25rem] flex-col overflow-hidden rounded-3xl lg:min-h-[34rem]',
      colors[item.background ?? 'navy'],
    )}
    item={item}
  >
    {item.image && typeof item.image === 'object' && (
      <div className="absolute inset-0 -z-10 overflow-hidden rounded-3xl">
        <Media
          fill
          imgClassName="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06] group-focus-visible:scale-[1.06] motion-reduce:transition-none"
          resource={item.image}
          size="(min-width: 1024px) 365px, 100vw"
        />
      </div>
    )}
    <div className="p-6 md:p-8 digio:max-md:p-4">
      <h3 className="text-2xl font-normal leading-tight digio:ds-heading-3 digio:max-md:text-xl">
        <Lines text={item.title} />
      </h3>
      {item.text && (
        <div className="grid transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none lg:grid-rows-[0fr] lg:opacity-0 lg:group-hover:grid-rows-[1fr] lg:group-hover:opacity-100 lg:group-focus-visible:grid-rows-[1fr] lg:group-focus-visible:opacity-100 [@media(hover:none)]:!grid-rows-[1fr] [@media(hover:none)]:!opacity-100">
          <p className="m-0 overflow-hidden text-sm font-medium">
            <span className="block pt-3 leading-6 digio:max-md:text-xs digio:max-md:leading-5">
              {item.text}
            </span>
          </p>
        </div>
      )}
    </div>
    <MobileButton
      className="absolute bottom-6 left-6 mt-0 text-white digio:max-md:bottom-4 digio:max-md:left-4"
      item={item}
    />
    {item.enableLink && item.link && (
      <span className="absolute inset-x-6 bottom-6 hidden translate-y-24 items-center justify-between text-sm font-semibold text-white opacity-0 transition-[opacity,translate] duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 md:flex">
        {item.link.label || 'Conhecer'}
        <span className="flex size-14 items-center justify-center rounded-full bg-[var(--button-accent-bg,var(--color-turquoise-400))] text-[var(--button-accent-fg,var(--color-navy-900))] transition-colors duration-200 hover:bg-[var(--button-accent-hover,var(--color-turquoise-300))]">
          <ArrowRightIcon className="size-5" />
        </span>
      </span>
    )}
  </Card>
)

export const ShowcaseBlock: React.FC<ShowcaseBlockProps> = ({
  heading,
  enableSectionLink,
  sectionLink,
  items,
}) => {
  const [first, ...rest] = items ?? []

  return (
    <section className="section-spacing bg-lilac-50 text-navy-900 digio:max-lg:py-12 digio:lg:pt-14">
      <div className="container">
        <div
          className={cn(
            'mb-8 flex flex-col items-start gap-4 md:mb-10 md:flex-row md:items-start md:justify-between',
            // Without the section button the title is centered.
            !enableSectionLink && 'md:justify-center md:text-center',
          )}
        >
          {heading && (
            <h2 className="text-[2rem] font-normal leading-[1.2] tracking-tight md:text-[3rem] md:leading-[1.15] digio:ds-display-4">
              <Lines highlightClassName="font-bold" text={heading} />
            </h2>
          )}
          {enableSectionLink && sectionLink && (
            <CMSLink
              {...sectionLink}
              appearance="outline"
              className="digio:max-md:hidden rounded-full border border-black/10 digio:h-10 digio:border-black/15 !border-[1px] bg-white text-navy-900 transition-colors duration-200 hover:!border-[var(--button-accent-bg,var(--color-turquoise-400))] hover:bg-white hover:shadow-[inset_0_0_0_1px_var(--button-accent-bg,var(--color-turquoise-400))] hover:text-[var(--button-accent-bg,var(--color-navy-900))] focus-visible:!border-[var(--button-accent-bg,var(--color-turquoise-400))] focus-visible:text-[var(--button-accent-bg,var(--color-navy-900))]"
              size="sm"
            >
              <Plus aria-hidden className="size-4" />
            </CMSLink>
          )}
        </div>

        <div data-track-action="card">
          <ShowcaseTrack>
            {[
              ...(first ? [<WideCard item={first} key="wide" />] : []),
              ...rest.map((item, i) => <TallCard item={item} key={item.id ?? i} />),
            ]}
          </ShowcaseTrack>
        </div>
      </div>
    </section>
  )
}
