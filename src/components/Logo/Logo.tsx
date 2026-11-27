import clsx from 'clsx'
import React from 'react'

interface Props {
  className?: string
  /** All-white logo, for dark backgrounds. */
  variant?: 'color' | 'white'
  loading?: 'lazy' | 'eager'
  priority?: 'auto' | 'high' | 'low'
}

// public/brand is cached by browsers for 30 days: bump `v` whenever one of these files changes.
const files = {
  color: '/brand/logo-digio.svg?v=2',
  white: '/brand/logo-digio-branco.svg?v=2',
}

/** Digio logo (from the current site, public/brand). */
export const Logo = ({
  className,
  variant = 'color',
  loading = 'lazy',
  priority = 'low',
}: Props) => (
  /* eslint-disable-next-line @next/next/no-img-element */
  <img
    alt="Digio"
    width={118}
    height={52}
    loading={loading}
    fetchPriority={priority}
    decoding="async"
    className={clsx('h-8 w-auto', className)}
    src={files[variant]}
  />
)
