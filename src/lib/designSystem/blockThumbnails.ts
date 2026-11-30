import type { Block, Field } from 'payload'

import { themeBlocks, themesOfBlock } from '../../blocks/themeBlocks'
import { thumbnailsOf } from './thumbnails'

/**
 * Manifest group (and folder) of a block's picture in a theme. A block of a single theme, and the
 * first theme of a shared one, use `blocks`; the other themes of a shared block get their own.
 */
export const pictureGroup = (block: string, theme: string): string => {
  const themes = themesOfBlock(block)
  return themes.indexOf(theme as keyof typeof themeBlocks) > 0 ? `blocks-${theme}` : 'blocks'
}

/** Picture of a block in a theme; unknown theme or missing picture: the one of `blocks`. */
export const blockPicture = (block: string, theme?: string | null): string | undefined =>
  (theme ? thumbnailsOf(pictureGroup(block, theme))[block] : undefined) ??
  thumbnailsOf('blocks')[block]

/**
 * Picture of a block in the admin's "add block" drawer, made by `npm run design-system:thumbs`.
 * A block without one keeps Payload's placeholder.
 *
 * Payload takes one fixed address per block, so a block shared by themes points to a route that
 * answers with the picture of the selected property.
 */
export const withThumbnail = (block: Block): Block => {
  const picture = blockPicture(block.slug)
  if (!picture) return block
  const url = themesOfBlock(block.slug).length > 1 ? `/api/block-thumbnail/${block.slug}` : picture

  // Empty text: the card's name is already next to the picture.
  return { ...block, admin: { ...block.admin, images: { thumbnail: { url, alt: '' } } } }
}

/** Blocks whose "style" field (`variant`) shows a picture of each look instead of a dropdown. */
export const styledBlocks = ['cards', 'imageContent', 'archive']

/** Manifest group (and folder) of the pictures of the block styles. */
export const stylesGroup = 'styles'

/** Name of the picture of a block style, in the manifest and on disk. */
export const stylePictureName = (block: string, style: string) => `${block}-${style}`

/** Gives the "style" field of a block the picture picker (components/admin/StylePicker). */
export const withStylePictures = (block: Block): Block => {
  if (!styledBlocks.includes(block.slug)) return block
  const manifest = thumbnailsOf(stylesGroup)

  const fields = block.fields.map((field): Field => {
    if (field.type !== 'select' || field.name !== 'variant' || field.hasMany) return field
    const pictures = Object.fromEntries(
      field.options.flatMap((option) => {
        const value = typeof option === 'string' ? option : option.value
        const picture = manifest[stylePictureName(block.slug, value)]
        return picture ? [[value, picture]] : []
      }),
    )
    return {
      ...field,
      admin: {
        ...field.admin,
        components: {
          ...field.admin?.components,
          Field: {
            path: '@/components/admin/StylePicker#StylePicker',
            clientProps: { pictures },
          },
        },
      },
    }
  })

  return { ...block, fields }
}
