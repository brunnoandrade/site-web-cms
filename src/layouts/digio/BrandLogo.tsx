import React from 'react'

import type { Media } from '@/payload-types'

import { Logo } from '@/components/Logo/Logo'
import { Picture } from '@/components/Picture'
import { cn } from '@/utilities/ui'

type Props = {
  /** Logo uploaded in the CMS; without it, the brand file in public/brand. */
  image?: Media | number | null
  variant?: 'color' | 'white'
  className?: string
  /** First screen (header): loads right away. */
  eager?: boolean
}

export const BrandLogo: React.FC<Props> = ({ image, variant, className, eager }) =>
  image && typeof image === 'object' && image.url ? (
    <Picture
      alt={image.alt || 'Digio'}
      className={cn('h-8 w-auto', className)}
      image={image}
      priority={eager}
      sizes="160px"
    />
  ) : (
    <Logo
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      priority={eager ? 'high' : 'low'}
      variant={variant}
    />
  )
