import { describe, expect, it } from 'vitest'

import { themeBlocks, themesOfBlock } from '../../blocks/themeBlocks'
import { Archive } from '../../blocks/ArchiveBlock/config'
import { Cards } from '../../blocks/Cards/config'
import { ImageContent } from '../../blocks/ImageContent/config'
import {
  blockPicture,
  pictureGroup,
  styledBlocks,
  withStylePictures,
  withThumbnail,
} from './blockThumbnails'

const thumbnail = (slug: string) =>
  (withThumbnail({ slug, fields: [] }).admin?.images?.thumbnail as { url: string }).url

describe('block pictures per theme', () => {
  it('has a picture of its own for every theme of a shared block', () => {
    for (const [theme, blocks] of Object.entries(themeBlocks)) {
      for (const block of blocks.filter((slug) => themesOfBlock(slug).length > 1)) {
        expect(blockPicture(block, theme)).toContain(`/${pictureGroup(block, theme)}/${block}.webp`)
      }
    }
    expect(blockPicture('archive', 'uber-conta')).not.toBe(blockPicture('archive', 'digio'))
  })

  it('serves a shared block through the route and the others as files', () => {
    expect(thumbnail('archive')).toBe('/api/block-thumbnail/archive')
    expect(thumbnail('cards')).toContain('/brand/design-system/blocks/cards.webp')
  })

  it('falls back to the default picture', () => {
    expect(blockPicture('archive')).toBe(blockPicture('archive', 'digio'))
    expect(blockPicture('archive', 'unknown')).toBe(blockPicture('archive', 'digio'))
  })
})

describe('style pictures', () => {
  it('has a picture for every style of the blocks with the picker', () => {
    const blocks = [Cards, ImageContent, Archive]
    expect(blocks.map((block) => block.slug).sort()).toEqual([...styledBlocks].sort())

    for (const block of blocks) {
      const field = withStylePictures(block).fields.find(
        (item) => 'name' in item && item.name === 'variant',
      )
      if (field?.type !== 'select') throw new Error(`${block.slug} has no style field`)
      const component = field.admin?.components?.Field as {
        clientProps: { pictures: Record<string, string> }
      }
      expect(Object.keys(component.clientProps.pictures).sort()).toEqual(
        field.options.map((option) => (typeof option === 'string' ? option : option.value)).sort(),
      )
    }
  })

  it('leaves the other blocks alone', () => {
    const block = { slug: 'faq', fields: [] }
    expect(withStylePictures(block)).toBe(block)
  })
})
