'use client'

import type { Post } from '@/payload-types'

import React from 'react'

import { DefaultPostView } from '@/components/PostPage/DefaultPostView'
import { UberPostView, type LatestPost } from '@/components/UberPost/View'
import { useDocumentPreview } from '@/components/LivePreview/useDocumentPreview'

type Props = {
  initialData: Post
  /** Origin of the admin (postMessage is accepted only from it). */
  cmsURL: string
  variant: 'default' | 'uber'
  /** Uber layout: latest posts, fetched by the server when the page loaded. */
  latest: LatestPost[]
}

/**
 * Post body for the admin's live preview. It follows the form through postMessage
 * (useDocumentPreview), so editing a field re-renders in place: no router refresh, no reload.
 */
export const LivePreviewPost: React.FC<Props> = ({ initialData, cmsURL, variant, latest }) => {
  const data = useDocumentPreview<Post>('posts', initialData, cmsURL)

  return variant === 'uber' ? (
    <UberPostView post={data} latest={latest} />
  ) : (
    <DefaultPostView post={data} />
  )
}
