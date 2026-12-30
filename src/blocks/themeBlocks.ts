import type { BlocksField } from 'payload'

import type { ThemePreset } from '../lib/themes'

/**
 * Page blocks offered to each theme: each one was designed for its property, so the admin only
 * lists (and accepts) the blocks of the theme of the page's property.
 *
 * A new block, or a new theme, has to be listed here (themeBlocks.test.ts).
 */
export const themeBlocks: Record<ThemePreset, string[]> = {
  digio: [
    'quickLinks',
    'loanSimulator',
    'showcase',
    'videoSteps',
    'carousel',
    'appPromo',
    'spotlight',
    'archive',
    'faqTabs',
    'finalCta',
    'benefits',
    'intro',
    'stepsPanel',
    'photoBanner',
    'mediaTabs',
    'support',
    'callout',
  ],
  'uber-conta': [
    'cards',
    'testimonials',
    'archive',
    'mediaBlock',
    'faq',
    'steps',
    'imageContent',
    'contacts',
    'documents',
    'partner',
    'story',
    'timeline',
  ],
}

/** Themes that offer a block, in the order of `themeBlocks`. */
export const themesOfBlock = (block: string): ThemePreset[] =>
  (Object.keys(themeBlocks) as ThemePreset[]).filter((theme) => themeBlocks[theme].includes(block))

/** Blocks of a theme; unknown presets fall back to Digio, as the site does (lib/themes.ts). */
export const blocksOfTheme = (preset?: string | null): string[] =>
  themeBlocks[preset as ThemePreset] ?? themeBlocks.digio

/** `filterOptions` of the page layout: the blocks of the theme of the selected property. */
export const filterBlocksByTheme: Extract<
  NonNullable<BlocksField['filterOptions']>,
  (...args: never[]) => unknown
> = async ({ data, req }) => {
  const tenant = data?.tenant
  const id = tenant && typeof tenant === 'object' ? tenant.id : tenant
  // No property yet: nothing to filter by. The field is required, and saving validates again.
  if (!id) return true

  const { themePreset } = await req.payload.findByID({
    collection: 'tenants',
    id,
    depth: 0,
    select: { themePreset: true },
    req,
  })

  return blocksOfTheme(themePreset)
}
