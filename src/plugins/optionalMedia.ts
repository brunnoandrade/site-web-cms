import type { Config, Field, Plugin } from 'payload'

import { skipAssets } from '@/utilities/contentSync'

/** Same fields with every `required` upload of `media` made optional, at any depth. */
export const withOptionalMedia = (fields: Field[]): Field[] =>
  fields.map((field) => {
    if (field.type === 'upload' && field.relationTo === 'media') {
      return { ...field, required: false } as Field
    }
    if (field.type === 'tabs') {
      return {
        ...field,
        tabs: field.tabs.map((tab) => ({ ...tab, fields: withOptionalMedia(tab.fields) })),
      }
    }
    if (field.type === 'blocks') {
      return {
        ...field,
        blocks: field.blocks.map((block) => ({
          ...block,
          fields: withOptionalMedia(block.fields),
        })),
      }
    }
    if ('fields' in field) {
      return { ...field, fields: withOptionalMedia(field.fields) } as Field
    }
    return field
  })

/**
 * Only for a content load without assets (SKIP_ASSETS=1, scripts/sync-env.sh): a page must save
 * even when its image is not in the environment yet. The app servers never set the variable, so
 * in the admin the images stay required.
 */
export const optionalMediaPlugin: Plugin = (config: Config): Config =>
  skipAssets()
    ? {
        ...config,
        collections: config.collections?.map((collection) => ({
          ...collection,
          fields: withOptionalMedia(collection.fields),
        })),
      }
    : config
