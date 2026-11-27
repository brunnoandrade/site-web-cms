import type { Metadata } from 'next'

// No default image: each property sends its own (utilities/seo.ts) or none.
export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => ({
  type: 'website',
  ...og,
})
