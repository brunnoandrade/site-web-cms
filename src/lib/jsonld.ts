import type { Faq, Page, Post } from '@/payload-types'

import type { Tenant } from '@/lib/cms'
import { localeOf } from '@/lib/helpStyle'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import { collapse, documentSeo, lexicalText, seoImage } from '@/utilities/seo'

type Node = Record<string, unknown>

const clean = <T extends Node>(node: T): T =>
  Object.fromEntries(Object.entries(node).filter(([, value]) => value != null && value !== '')) as T

const abs = (tenant: Tenant, path: string) => `${tenant.siteUrl}${path}`

const absoluteUrl = (tenant: Tenant, url: string) =>
  url.startsWith('http') ? url : abs(tenant, url)

/** Square logo (180x180) of the organization: the property's app icon, or the platform's. */
const organizationLogo = (tenant: Tenant) => {
  const icon = tenant.appIcon
  return icon && typeof icon === 'object' && icon.url
    ? absoluteUrl(tenant, getMediaUrl(icon.url))
    : abs(tenant, '/icons/apple-touch-icon.png')
}

/** Organization and WebSite of the property, on every page. */
export const siteNodes = (tenant: Tenant, searchPath?: string): Node[] => [
  {
    '@graph': [
      clean({
        '@type': 'Organization',
        '@id': abs(tenant, '/#organization'),
        name: tenant.name,
        url: tenant.siteUrl,
        legalName: tenant.company?.legalName,
        taxID: tenant.company?.cnpj,
        address: tenant.company?.address
          ? { '@type': 'PostalAddress', streetAddress: tenant.company.address }
          : undefined,
        contactPoint: tenant.company?.sacPhone
          ? {
              '@type': 'ContactPoint',
              contactType: 'customer service',
              telephone: tenant.company.sacPhone,
              areaServed: 'BR',
              availableLanguage: localeOf(tenant),
            }
          : undefined,
        sameAs: tenant.socials?.length ? tenant.socials.map((item) => item.url) : undefined,
        logo: {
          '@type': 'ImageObject',
          url: organizationLogo(tenant),
          width: 180,
          height: 180,
        },
      }),
      clean({
        '@type': 'WebSite',
        '@id': abs(tenant, '/#website'),
        url: tenant.siteUrl,
        name: tenant.name,
        inLanguage: localeOf(tenant),
        publisher: { '@id': abs(tenant, '/#organization') },
        potentialAction: searchPath
          ? {
              '@type': 'SearchAction',
              target: `${abs(tenant, searchPath)}?q={search_term_string}`,
              'query-input': 'required name=search_term_string',
            }
          : undefined,
      }),
    ],
  },
]

/** The property's app (`app` field), listed on every page. None for properties without one. */
export const appNode = (tenant: Tenant): Node | null => {
  const { name, androidUrl, iosUrl } = tenant.app ?? {}
  const urls = [androidUrl, iosUrl].filter((url): url is string => Boolean(url))
  if (!name || urls.length === 0) return null
  return {
    '@type': 'SoftwareApplication',
    name,
    operatingSystem: [androidUrl && 'ANDROID', iosUrl && 'IOS'].filter(Boolean).join(', '),
    applicationCategory: 'FinanceApplication',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
    downloadUrl: urls,
  }
}

export const breadcrumbNode = (
  tenant: Tenant,
  items: { name: string; path?: string }[],
  id?: string,
): Node =>
  clean({
    '@type': 'BreadcrumbList',
    '@id': id,
    itemListElement: items.map((item, i) =>
      clean({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        item:
          item.path != null
            ? item.path === '/'
              ? tenant.siteUrl
              : abs(tenant, item.path)
            : undefined,
      }),
    ),
  })

export const webPageNode = (
  tenant: Tenant,
  {
    path,
    name,
    description,
    type = 'WebPage',
    extra = {},
  }: {
    path: string
    name: string
    description?: string | null
    type?: 'WebPage' | 'CollectionPage'
    extra?: Node
  },
): Node =>
  clean({
    '@type': type,
    name,
    description,
    url: abs(tenant, path === '/' ? '' : path),
    inLanguage: localeOf(tenant),
    ...extra,
  })

type PopulatedFaq = Pick<Faq, 'question' | 'answer'>

const faqNode = (items: { question: string; answer: string }[]): Node | null => {
  if (items.length === 0) return null
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}

/** FAQPage with the questions shown by the page's FAQ blocks (none: no node). */
export const faqPageNode = (layout: Page['layout'] | undefined): Node | null => {
  const faqs: PopulatedFaq[] = []
  for (const block of layout ?? []) {
    if (block.blockType !== 'faq') continue
    for (const faq of block.faqs ?? []) if (typeof faq === 'object') faqs.push(faq)
  }
  return faqNode(
    faqs.map((faq) => ({
      question: faq.question,
      answer: collapse(lexicalText((faq.answer as { root?: unknown })?.root)),
    })),
  )
}

/** FAQPage with the questions registered in the post (none: no node). */
export const postFaqNode = (post: Pick<Post, 'faq'>): Node | null => faqNode(post.faq ?? [])

export const qaPageNode = (tenant: Tenant, faq: Faq, path: string): Node => {
  const url = abs(tenant, path)
  const author = { '@type': 'Organization', name: tenant.name, url: tenant.siteUrl }
  const text = collapse(lexicalText((faq.answer as { root?: unknown })?.root))
  return {
    '@type': 'QAPage',
    name: faq.question,
    url,
    mainEntity: {
      '@type': 'Question',
      name: faq.question,
      url,
      answerCount: 1,
      datePublished: faq.createdAt,
      author,
      acceptedAnswer: { '@type': 'Answer', text, datePublished: faq.createdAt, url, author },
    },
  }
}

export const itemListNode = (tenant: Tenant, items: { name: string; path: string }[]): Node => ({
  '@type': 'ItemList',
  numberOfItems: items.length,
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    url: abs(tenant, item.path),
  })),
})

/**
 * Authors of a post as schema.org `Person` (name, photo). There are no public author pages, so no
 * `url`. A post without authors is credited to the organization.
 */
export const authorNodes = (tenant: Tenant, post: Pick<Post, 'authors'>): Node[] => {
  const people = (post.authors ?? [])
    .filter((author): author is Exclude<typeof author, number> => typeof author === 'object')
    .map((author) =>
      clean({
        '@type': 'Person',
        name: author.name,
        description: author.bio,
        image:
          author.avatar && typeof author.avatar === 'object' && author.avatar.url
            ? absoluteUrl(tenant, getMediaUrl(author.avatar.url))
            : undefined,
      }),
    )
  return people.length > 0
    ? people
    : [{ '@type': 'Organization', '@id': abs(tenant, '/#organization') }]
}

export const blogPostingNode = (
  tenant: Tenant,
  post: Post,
  path: string,
  articleBody: string,
): Node => {
  const url = abs(tenant, path)
  const seo = documentSeo(post)
  const shareImage = seoImage(tenant, seo.image)
  return clean({
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    mainEntityOfPage: { '@id': `${url}#webpage` },
    isPartOf: { '@id': `${url}#webpage` },
    headline: post.title,
    description: seo.description,
    abstract: seo.description,
    articleBody,
    image: shareImage && absoluteUrl(tenant, shareImage),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    inLanguage: localeOf(tenant),
    articleSection:
      typeof post.category === 'object' && post.category ? post.category.title : undefined,
    author: authorNodes(tenant, post),
    publisher: { '@id': abs(tenant, '/#organization') },
  })
}
