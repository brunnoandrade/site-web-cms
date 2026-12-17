import type { Metadata } from 'next'

import type { Media, Page, Post } from '@/payload-types'

import type { Tenant } from '@/lib/cms'
import { getMediaUrl } from './getMediaUrl'

/** Robots directive of every public page (what the current site sends). */
export const SEO_ROBOTS: Metadata['robots'] = {
  index: true,
  follow: true,
  'max-image-preview': 'large',
  'max-snippet': -1,
  'max-video-preview': -1,
}

/** Robots directive of a property: closed to search engines when its indexing is blocked (DEV/HML). */
export const robotsOf = (tenant: Tenant, noindex?: boolean): Metadata['robots'] =>
  tenant.blockIndexing
    ? { index: false, follow: false }
    : noindex
      ? { index: false, follow: true }
      : SEO_ROBOTS

/** Description of a page: its own, then the property's default. */
export const seoDescription = (tenant: Tenant, description?: string | null) =>
  description || tenant.seoDefaultDescription || undefined

/** Text of a Lexical tree, words separated by one space. */
export const lexicalText = (node: unknown): string => {
  if (!node || typeof node !== 'object') return ''
  const { text, children } = node as { text?: string; children?: unknown[] }
  return `${text ?? ''} ${Array.isArray(children) ? children.map(lexicalText).join(' ') : ''}`
}

export const collapse = (value: string) => value.replace(/\s+/g, ' ').trim()

/** `<title>` of a page: its title plus the property's suffix (" | Digio", " • Uber Conta"). */
export const seoTitle = (tenant: Tenant, title?: string | null) =>
  title ? `${title}${tenant.seoTitleSuffix || ` | ${tenant.name}`}` : tenant.name

/** The upload as a populated image (not an id, not a video), or undefined. */
const imageOf = (image?: Media | number | null): Media | undefined =>
  image &&
  typeof image === 'object' &&
  image.url &&
  (!image.mimeType || image.mimeType.startsWith('image/'))
    ? image
    : undefined

export type ShareImage = { url: string; width?: number; height?: number; alt?: string }

const shareImageOf = (image?: Media | number | null): ShareImage | undefined => {
  const media = imageOf(image)
  if (!media) return undefined
  // The 1200px "og" size when it exists; its own dimensions then, the original's otherwise.
  const og = media.sizes?.og
  const sized = og?.url ? og : media
  return {
    url: getMediaUrl(sized.url!),
    width: sized.width ?? undefined,
    height: sized.height ?? undefined,
    alt: media.alt || undefined,
  }
}

/**
 * Share image: the page's own, then the property's default, then the property's app icon (its logo,
 * better than another brand's image). Without any of them, no image is sent.
 */
export const seoShareImage = (
  tenant: Tenant,
  image?: Media | number | null,
): ShareImage | undefined =>
  shareImageOf(image) ?? shareImageOf(tenant.seoDefaultImage) ?? shareImageOf(tenant.appIcon)

export const seoImage = (tenant: Tenant, image?: Media | number | null) =>
  seoShareImage(tenant, image)?.url

/** Description length that Google shows without cutting. */
export const DESCRIPTION_MAX = 160

/** `text` cut at a word boundary within `max` characters, with an ellipsis when cut. */
export const excerpt = (text: string, max = DESCRIPTION_MAX) => {
  const flat = collapse(text)
  if (flat.length <= max) return flat
  const cut = flat.slice(0, max - 1)
  const space = cut.lastIndexOf(' ')
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,;:.\-–—]+$/, '')}…`
}

type SeoDoc = {
  title?: string | null
  meta?: {
    title?: string | null
    description?: string | null
    image?: Media | number | null
  } | null
  heroImage?: Media | number | null
  content?: unknown
}

/**
 * What a page or post sends when its SEO tab is left empty: its own title; for posts the start of
 * the text; its featured image (post). A page without its own image gets the property's default.
 */
export const documentSeo = (doc?: SeoDoc | null) => ({
  title: doc?.meta?.title || doc?.title,
  description:
    doc?.meta?.description ||
    (doc?.content ? excerpt(lexicalText((doc.content as { root?: unknown }).root)) : undefined),
  // A page's hero is a layout background (often without the brand), so it is not a share image:
  // pages fall back to the property's image. A post's featured image is its content.
  image: imageOf(doc?.meta?.image) ?? imageOf(doc?.heroImage),
})

type Args = {
  tenant: Tenant
  /** Public path with the query that identifies the page (`/blog?page=2`), the canonical URL. */
  path: string
  title?: string | null
  description?: string | null
  keywords?: string | null
  image?: Media | number | null
  /** Open Graph type: "website" (default) or "article". */
  type?: 'website' | 'article'
  publishedTime?: string | null
  modifiedTime?: string | null
  /** Pages that should stay out of search results (results of the site search). */
  noindex?: boolean
}

/**
 * Metadata of a public page: <title> with the property's suffix, og:title and twitter:title
 * without it, the share image, robots and keywords. Relative URLs resolve against the
 * property's metadataBase ([tenant]/layout.tsx).
 */
export const buildMetadata = ({
  tenant,
  path,
  title,
  description: ownDescription,
  keywords,
  image,
  type = 'website',
  publishedTime,
  modifiedTime,
  noindex,
}: Args): Metadata => {
  const url = `${tenant.siteUrl}${path}`
  const shareImage = seoShareImage(tenant, image)
  const shareTitle = title || tenant.name
  const description = seoDescription(tenant, ownDescription)
  return {
    title: seoTitle(tenant, title),
    description: description || undefined,
    keywords: keywords || undefined,
    robots: robotsOf(tenant, noindex),
    alternates: { canonical: url },
    openGraph: {
      type,
      title: shareTitle,
      description: description || undefined,
      url,
      siteName: tenant.name,
      images: shareImage && [{ ...shareImage, alt: shareImage.alt || shareTitle }],
      ...(type === 'article'
        ? { publishedTime: publishedTime ?? undefined, modifiedTime: modifiedTime ?? undefined }
        : {}),
    },
    twitter: {
      card: shareImage ? 'summary_large_image' : 'summary',
      title: shareTitle,
      description: description || undefined,
      images: shareImage && [{ url: shareImage.url, alt: shareImage.alt || shareTitle }],
    },
  }
}

export type MetaDoc = Pick<Page | Post, 'meta'>
