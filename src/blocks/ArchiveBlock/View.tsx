import type { Post, ArchiveBlock as ArchiveBlockProps } from '@/payload-types'

import React from 'react'
import RichText from '@/components/RichText'

import { ArrowRightIcon } from '@/components/ArrowRightIcon'
import { Card } from '@/components/Card'
import { Media } from '@/components/Media'
import { CMSLink } from '@/components/Link'
import { Section, isDarkTheme } from '@/components/Section'
import Link from 'next/link'
import { paths, type UrlStyle } from '@/routes'

import { BlogCarousel } from './BlogCarousel'
import type { FeedItem } from './feed'

export type ArchiveBlockViewProps = ArchiveBlockProps & {
  /** URL policy of the property (trailing slash, flat posts); defaults to the Digio form. */
  urlStyle?: UrlStyle
  id?: string
  posts: Post[]
  /** External feed items (Medium): when present, the carousel shows them instead of `posts`. */
  feed?: FeedItem[]
  /** Text of the link of each carousel card (tenant "Textos do site"). */
  readMoreLabel?: string
}

/**
 * Uber Conta blog slide: photo on top (zooms on hover), grey area with a 2-line title and a blue
 * "Leia no Blog" link. The whole card is the link.
 */
const BlogSlide: React.FC<{
  title: string
  href: string
  image?: NonNullable<Post['meta']>['image'] | string | null
  external?: boolean
  readMoreLabel: string
}> = ({ title, href, image, external, readMoreLabel }) => (
  <Link
    className="group block h-full overflow-hidden rounded-lg"
    href={href}
    {...(external ? { rel: 'noopener noreferrer', target: '_blank' } : {})}
  >
    <span className="relative block h-[170px] w-full overflow-hidden bg-[#e8e8e8] min-[1400px]:h-[200px]">
      {typeof image === 'string' ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          alt=""
          className="absolute inset-0 size-full object-cover transition-transform duration-200 group-hover:scale-[1.16] motion-reduce:transition-none"
          loading="lazy"
          src={image}
        />
      ) : (
        image &&
        typeof image === 'object' && (
          <Media
            fill
            imgClassName="object-cover transition-transform duration-200 group-hover:scale-[1.16] motion-reduce:transition-none"
            resource={image}
            size="280px"
          />
        )
      )}
    </span>
    <span className="block bg-[#f3f3f3] p-6">
      <h4 className="line-clamp-2 min-h-10 text-[1.3em] font-semibold leading-tight text-black">
        {title}
      </h4>
      <span className="link-underline mt-4 text-sm text-[#276ef1]">
        {readMoreLabel}
        <ArrowRightIcon className="-mt-0.5 ml-2 inline w-[15px]" />
      </span>
    </span>
  </Link>
)

/** Presentational part of the archive: no data fetching, so it also renders in the live preview. */
export const ArchiveBlockView: React.FC<ArchiveBlockViewProps> = (props) => {
  const {
    id,
    theme,
    variant,
    eyebrow,
    enableMoreLink,
    moreLink,
    introContent,
    posts,
    feed = [],
    urlStyle,
  } = props
  // Empty field (null in the live preview) falls back to the default of each style.
  const customLabel = props.readMoreLabel?.trim()
  const readMoreLabel = customLabel || 'Leia no Blog'
  const urls = paths(urlStyle)

  if (posts.length === 0 && feed.length === 0) return null
  const dark = isDarkTheme(theme)

  if (variant === 'carousel') {
    return (
      <Section id={`block-${id}`} theme={theme}>
        <BlogCarousel
          aside={
            <div>
              {eyebrow && <p className="mb-4 mt-0 font-normal text-[#4b4b4b]">{eyebrow}</p>}
              {introContent && (
                <RichText
                  className="[&_h2]:mb-0 [&_h2]:text-[min(3rem,calc(1.425rem+2.1vw))] [&_h2]:font-semibold [&_h2]:leading-none"
                  data={introContent}
                  enableGutter={false}
                />
              )}
              {enableMoreLink && moreLink && (
                <CMSLink
                  {...moreLink}
                  appearance="secondary"
                  className="mt-8 h-auto rounded-[0.6rem] bg-[#e8e8e8] px-[1.7rem] py-4 text-base font-normal text-black hover:bg-black/[0.08] min-[992px]:[&_svg]:hidden"
                >
                  <ArrowRightIcon className="size-[15px]" />
                </CMSLink>
              )}
            </div>
          }
          label="Posts do blog"
        >
          {feed.length > 0
            ? feed.map((item) => (
                <BlogSlide
                  key={item.href}
                  external
                  href={item.href}
                  image={item.image}
                  readMoreLabel={readMoreLabel}
                  title={item.title}
                />
              ))
            : posts.map((post) => (
                <BlogSlide
                  key={post.id}
                  href={urls.document('posts', post) ?? '#'}
                  image={post.meta?.image}
                  readMoreLabel={readMoreLabel}
                  title={post.title}
                />
              ))}
        </BlogCarousel>
      </Section>
    )
  }

  // Digio: eyebrow and title on top with the blog button on the right, then 3 image cards with
  // title, description and "Saiba mais" (scrolls sideways on phones).
  if (variant === 'editorial') {
    const cards = posts.map((post) => ({
      key: String(post.id),
      title: post.title,
      description: post.meta?.description,
      href: urls.document('posts', post) ?? '#',
      image: post.meta?.image ?? post.heroImage,
    }))
    return (
      <Section
        className="bg-lilac-50 py-12 digio:max-lg:py-10 lg:py-24 digio:lg:py-20"
        id={`block-${id}`}
        spacing="none"
      >
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              {eyebrow && (
                <p className="m-0 mb-2 text-base font-medium text-[var(--button-accent-bg,#cc0b2f)] digio:max-lg:text-sm">
                  {eyebrow}
                </p>
              )}
              {introContent && (
                <RichText
                  className="[&_h2]:m-0 [&_h2]:text-[2rem] [&_h2]:font-normal [&_h2]:leading-[1.15] lg:[&_h2]:text-[3rem] digio:[&_h2]:ds-display-4 [&_strong]:font-bold"
                  data={introContent}
                  enableGutter={false}
                />
              )}
            </div>
            {enableMoreLink && moreLink && (
              <CMSLink
                {...moreLink}
                appearance="outline"
                className="h-12 rounded-full border border-navy-900/15 digio:hover:shadow-none !border-[1px] bg-transparent px-5 text-sm font-semibold text-navy-900 transition-colors duration-200 hover:!border-[var(--button-accent-bg,var(--color-navy-900))] hover:bg-transparent hover:text-[var(--button-accent-bg,var(--color-navy-900))] hover:shadow-[inset_0_0_0_1px_var(--button-accent-bg,var(--color-navy-900))] focus-visible:!border-[var(--button-accent-bg,var(--color-navy-900))] focus-visible:text-[var(--button-accent-bg,var(--color-navy-900))] max-md:hidden digio:max-md:inline-flex digio:max-md:h-11 digio:max-md:text-xs"
              >
                <ArrowRightIcon className="size-[15px]" />
              </CMSLink>
            )}
          </div>
          <ul className="-mr-4 mt-8 flex snap-x gap-4 overflow-x-auto pr-4 [scrollbar-width:none] lg:mr-0 lg:mt-10 lg:grid lg:grid-cols-3 lg:gap-4 lg:overflow-visible lg:pr-0">
            {cards.map((card) => (
              <li
                className="w-[17.5rem] shrink-0 snap-start digio:max-lg:w-[18.75rem] lg:w-auto"
                key={card.key}
              >
                <Link
                  // Hover / focus: the card gets a white background, the title turns blue and the link shows an arrow.
                  className="group block h-full rounded-3xl pb-6 transition-colors duration-300 hover:bg-white focus-visible:bg-white"
                  href={card.href}
                >
                  <span className="relative block aspect-[1.44] overflow-hidden rounded-2xl bg-lilac-100 transition-[border-radius] duration-300 group-hover:rounded-b-none group-focus-visible:rounded-b-none">
                    {card.image && typeof card.image === 'object' && (
                      <Media
                        fill
                        imgClassName="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                        resource={card.image}
                        size="(min-width: 1024px) 365px, 280px"
                      />
                    )}
                  </span>
                  <span className="block px-4 pt-4">
                    <h3 className="m-0 line-clamp-2 translate-y-2 text-base font-normal leading-7 text-navy-900 transition-[color,translate] duration-300 group-hover:translate-y-0 group-hover:text-brand-blue group-focus-visible:translate-y-0 group-focus-visible:text-brand-blue motion-reduce:translate-y-0 lg:text-lg digio:ds-heading-4">
                      {card.title}
                    </h3>
                    {card.description && (
                      <span className="mt-1 line-clamp-1 block translate-y-2 text-xs text-navy-900/70 transition-[translate] duration-[400ms] group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:translate-y-0 digio:text-sm digio:max-lg:text-xs">
                        {card.description}
                      </span>
                    )}
                    <span className="mt-5 inline-flex translate-y-2 items-center text-sm font-semibold text-brand-blue transition-[color,translate] duration-500 group-hover:translate-y-0 group-hover:text-navy-900 group-focus-visible:translate-y-0 group-focus-visible:text-navy-900 motion-reduce:translate-y-0">
                      {customLabel || 'Saiba mais'}
                      <ArrowRightIcon className="ml-0 size-[15px] max-w-0 -translate-x-2 overflow-hidden opacity-0 transition-[margin,max-width,opacity,translate] duration-300 group-hover:ml-2 group-hover:max-w-[15px] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:ml-2 group-focus-visible:max-w-[15px] group-focus-visible:translate-x-0 group-focus-visible:opacity-100" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    )
  }

  // Title and "see all" on the left, the latest posts on the right (Uber Conta blog layout).
  return (
    <Section id={`block-${id}`} theme={theme}>
      <div className="container grid gap-10 lg:grid-cols-[1fr_3fr] lg:gap-12">
        <div>
          {introContent && (
            <RichText
              className="[&_h2]:text-3xl [&_h2]:md:text-title"
              data={introContent}
              enableGutter={false}
            />
          )}
          {enableMoreLink && moreLink && (
            <CMSLink {...moreLink} appearance={dark ? 'inverse' : 'default'} className="mt-6" />
          )}
        </div>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <li key={post.id}>
              <Card className="h-full" doc={post} relationTo="posts" showCategories />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
