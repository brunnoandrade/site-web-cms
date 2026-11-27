'use client'

import type { StaticImageData } from 'next/image'

import { cn } from '@/utilities/ui'
import NextImage from 'next/image'
import React from 'react'

import type { Props as MediaProps } from '../types'

import { getMediaUrl } from '@/utilities/getMediaUrl'
import { defaultSizes } from '@/utilities/imageSizes'

/**
 * ImageMedia
 *
 * No blur placeholder: the dark thumbnail it showed while loading looked like a black patch behind
 * the content. The image just appears (the space is already reserved by width/height or `fill`).
 *
 * Media URLs come from the CMS already pointing at the public media storage
 * (MEDIA_PUBLIC_URL: MinIO locally, CDN in higher environments), so images do not depend
 * on the CMS being up. next/image optimizes them through `images.remotePatterns`, which is
 * built from NEXT_PUBLIC_MEDIA_URL in next.config.ts.
 */

export const ImageMedia: React.FC<MediaProps> = (props) => {
  const {
    alt: altFromProps,
    fill,
    pictureClassName,
    imgClassName,
    priority,
    resource,
    size: sizeFromProps,
    src: srcFromProps,
    loading: loadingFromProps,
    quality = 75,
    draggable,
  } = props

  let width: number | undefined
  let height: number | undefined
  let alt = altFromProps
  let src: StaticImageData | string = srcFromProps || ''

  if (!src && resource && typeof resource === 'object') {
    const { alt: altFromResource, height: fullHeight, url, width: fullWidth } = resource

    width = fullWidth!
    height = fullHeight!
    alt = altFromResource || ''

    const cacheTag = resource.updatedAt

    src = getMediaUrl(url, cacheTag)
  }

  const loading = loadingFromProps || (!priority ? 'lazy' : undefined)

  // Tells the browser which width of the srcset to download.
  const sizes = sizeFromProps || defaultSizes({ width }, fill)

  return (
    // With `fill` the <picture> is the positioned parent next/image expects: it covers the
    // positioned ancestor, and the image fills it.
    <picture className={cn(fill && 'absolute inset-0 block', pictureClassName)}>
      <NextImage
        alt={alt || ''}
        className={cn(imgClassName)}
        draggable={draggable}
        fill={fill}
        height={!fill ? height : undefined}
        placeholder="empty"
        priority={priority}
        quality={quality}
        loading={loading}
        sizes={sizes}
        src={src}
        width={!fill ? width : undefined}
      />
    </picture>
  )
}
