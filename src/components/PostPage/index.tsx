import type { Metadata } from 'next'

import { categorySlugOf } from '@/routes'
import { draftMode } from 'next/headers'
import { notFound, permanentRedirect } from 'next/navigation'
import React, { cache } from 'react'

import { findOne } from '@/lib/cms'
import { requireTenant } from '@/lib/tenant'
import { texts } from '@/lib/texts'
import { pathsOf } from '@/lib/urlStyle'
import { generateMeta } from '@/utilities/generateMeta'
import { LivePreviewPost } from '@/components/LivePreviewPost'
import { DefaultPostView } from '@/components/PostPage/DefaultPostView'
import { JsonLd } from '@/components/JsonLd'
import { UberPost, latestPostsOf } from '@/components/UberPost'
import { blogPostingNode, breadcrumbNode, postFaqNode, webPageNode } from '@/lib/jsonld'
import { collapse, lexicalText } from '@/utilities/seo'
import { isUberConta } from '@/lib/uber-help'
import { getCMSPublicURL } from '@/utilities/getURL'

export const queryPostBySlug = cache(async ({ tenant, slug }: { tenant: string; slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  return findOne('posts', {
    tenant,
    draft,
    tags: [`posts_${slug}`],
    where: {
      slug: {
        equals: slug,
      },
    },
  })
})

/**
 * A blog post, whatever URL form the property uses: /blog/<categoria>/<slug>/ (WordPress) or the
 * flat /blog/<slug>. `category` is the category segment of the URL when it has one; a post
 * requested under another category goes to its canonical URL.
 */
export async function PostPage({
  tenant: tenantSlug,
  slug,
  category,
}: {
  tenant: string
  slug: string
  category?: string
}) {
  const { isEnabled: draft } = await draftMode()
  const tenant = await requireTenant(tenantSlug)
  const post = await queryPostBySlug({ tenant: tenant.slug, slug })

  // Redirects are answered earlier, by the proxy (src/proxy.ts).
  if (!post) notFound()

  // Same post under another URL: send to the canonical one (as WordPress does).
  const postCategory = categorySlugOf(post.category)
  if (!postCategory) notFound()
  const canonical = pathsOf(tenant).post(postCategory, post.slug!)
  if (category !== undefined && canonical !== pathsOf(tenant).post(category, post.slug!)) {
    permanentRedirect(canonical)
  }

  // Live preview (admin iframe): the form drives the page in the browser, no refresh on each edit.
  if (draft) {
    const uber = isUberConta(tenant)
    return (
      <LivePreviewPost
        initialData={post}
        cmsURL={getCMSPublicURL()}
        variant={uber ? 'uber' : 'default'}
        latest={uber ? await latestPostsOf(tenant.slug) : []}
      />
    )
  }

  // Structured data of every post, whatever the property's layout.
  const faqNode = postFaqNode(post)
  const jsonLd = (
    <JsonLd
      data={[
        breadcrumbNode(
          tenant,
          [
            { name: texts.crumbHome, path: '/' },
            { name: 'Blog', path: pathsOf(tenant).blogIndex() },
            ...(typeof post.category === 'object' && post.category
              ? [
                  {
                    name: post.category.title,
                    path: pathsOf(tenant).blogPage(1, post.category.slug),
                  },
                ]
              : []),
            { name: post.title, path: canonical },
          ],
          `${tenant.siteUrl}${canonical}#breadcrumb`,
        ),
        webPageNode(tenant, {
          path: canonical,
          name: post.title,
          description: post.meta?.description,
          extra: {
            '@id': `${tenant.siteUrl}${canonical}#webpage`,
            datePublished: post.publishedAt,
            dateModified: post.updatedAt,
          },
        }),
        blogPostingNode(
          tenant,
          post,
          canonical,
          collapse(lexicalText((post.content as { root?: unknown })?.root)),
        ),
        ...(faqNode ? [faqNode] : []),
      ]}
    />
  )

  if (isUberConta(tenant)) {
    return (
      <>
        <UberPost post={post} tenant={tenant.slug} />
        {jsonLd}
      </>
    )
  }

  return (
    <>
      <DefaultPostView post={post} />
      {jsonLd}
    </>
  )
}

export async function postMetadata({
  tenant: tenantSlug,
  slug,
}: {
  tenant: string
  slug: string
}): Promise<Metadata> {
  const tenant = await requireTenant(tenantSlug)
  const post = await queryPostBySlug({ tenant: tenant.slug, slug })
  const postCategory = categorySlugOf(post?.category)

  return generateMeta({
    doc: post,
    tenant,
    type: 'article',
    path:
      postCategory && post?.slug
        ? pathsOf(tenant).post(postCategory, post.slug)
        : pathsOf(tenant).blogIndex(),
  })
}
