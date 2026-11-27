import type { CollectionConfig, Field, FieldAccess, Plugin } from 'payload'

import { t } from '../utilities/labels'
import { keepPreviousAuthor, setChangeAuthor } from './hooks'

// Names and e-mails of the team never reach the public API (published documents are public).
const loggedIn: FieldAccess = ({ req: { user } }) => Boolean(user)
// Only the hook writes these fields: API clients cannot sign a change as someone else.
const never: FieldAccess = () => false

const access = { create: never, read: loggedIn, update: never }

const authorFields: Field[] = [
  {
    name: 'lastChangedBy',
    type: 'relationship',
    relationTo: 'users',
    access,
    admin: { hidden: true },
  },
  {
    name: 'lastChangedByName',
    label: t('Última alteração por', 'Last changed by'),
    type: 'text',
    access,
    admin: { position: 'sidebar', readOnly: true },
  },
]

const withAuthor = (collection: CollectionConfig): CollectionConfig => {
  const components = collection.admin?.components
  // `root` replaces every document view and excludes the others; no collection here uses it.
  const edit = components?.views?.edit as Record<string, never> | undefined

  return {
    ...collection,
    fields: [...collection.fields, ...authorFields],
    hooks: {
      ...collection.hooks,
      beforeChange: [
        ...(collection.hooks?.beforeChange ?? []),
        keepPreviousAuthor,
        setChangeAuthor,
      ],
    },
    admin: {
      ...collection.admin,
      components: {
        ...components,
        views: {
          ...components?.views,
          edit: {
            ...edit,
            // Native history screens with the author added.
            versions: { Component: '@/versionAuthor/VersionsView#VersionsViewWithAuthor' },
            version: { Component: '@/versionAuthor/VersionView#VersionViewWithAuthor' },
          },
        },
      },
    },
  }
}

/** Every collection with version history records and shows who made each change. */
export const versionAuthorPlugin: Plugin = (config) => ({
  ...config,
  collections: config.collections?.map((collection) =>
    collection.versions ? withAuthor(collection) : collection,
  ),
})
