import type {
  CollectionBeforeChangeHook,
  CollectionBeforeOperationHook,
  CollectionConfig,
  CollectionSlug,
  Field,
  FieldAccess,
  Plugin,
} from 'payload'
import { APIError, Forbidden } from 'payload'

import type { User } from '@/payload-types'

import { getTenantIDsWithRoles, isRoot } from './roles'

/**
 * What the SEO role can do on documents with a SEO tab: change that tab only, and publish it
 * only when nothing else is waiting to be published. It never unpublishes.
 */
const SEO_TAB = 'meta'
// Say who saved, not what the page says: they differ after any save.
const AUTHOR_FIELDS = ['lastChangedBy', 'lastChangedByName']
const COLLECTIONS: CollectionSlug[] = ['pages', 'posts']

/** Has the SEO role on the document's tenant and no role there that can edit content. */
export const isSeoOnly = (user: User | null | undefined, tenant: unknown): boolean => {
  if (!user || isRoot(user)) return false

  const id = String(typeof tenant === 'object' && tenant ? (tenant as { id: unknown }).id : tenant)
  const has = (...roles: Parameters<typeof getTenantIDsWithRoles>[1]) =>
    getTenantIDsWithRoles(user, roles).map(String).includes(id)

  return has('seo') && !has('admin', 'editor')
}

const notSeoOnly: FieldAccess = ({ req, doc }) => !isSeoOnly(req.user as User | null, doc?.tenant)

/** Denies updates of every data field but the SEO tab; unnamed containers are walked into. */
const lock = (fields: Field[], names: string[]): Field[] =>
  fields.map((field) => {
    if (field.type === 'tabs') {
      return {
        ...field,
        tabs: field.tabs.map((tab) => {
          if (!('name' in tab) || !tab.name) return { ...tab, fields: lock(tab.fields, names) }
          if (tab.name === SEO_TAB) return tab
          throw new Error(`Aba "${tab.name}" não coberta pela restrição do perfil SEO`)
        }),
      }
    }
    if ('name' in field && field.name) {
      if (field.type === 'ui' || field.name === SEO_TAB) return field
      names.push(field.name)
      const own = 'access' in field ? field.access : undefined
      const update: FieldAccess = async (args) =>
        (await notSeoOnly(args)) && (own?.update ? own.update(args) : true)
      return { ...field, access: { ...own, update } } as Field
    }
    return 'fields' in field ? { ...field, fields: lock(field.fields, names) } : field
  })

/** A write that does not just save a draft changes the live document: it has to be a publish. */
const forbidUnpublish: CollectionBeforeOperationHook = async ({ args, operation, req }) => {
  if (operation !== 'update' || !req.user) return args

  const { draft, data, id, collection, overrideAccess } = args as {
    draft?: boolean
    data?: { _status?: string }
    id?: number | string
    collection: { config: { slug: CollectionSlug } }
    overrideAccess?: boolean
  }
  if (overrideAccess || data?._status === 'published' || draft) return args

  const user = req.user as User
  // Bulk updates have no id: refused for anyone who is SEO-only somewhere.
  if (id === undefined) {
    if (getTenantIDsWithRoles(user, ['seo']).some((t) => isSeoOnly(user, t))) {
      throw new Forbidden(req.t)
    }
    return args
  }

  const latest = (await req.payload.findByID({
    collection: collection.config.slug,
    id,
    depth: 0,
    draft: true,
    overrideAccess: true,
    disableErrors: true,
    req,
  })) as { tenant?: unknown; _status?: string } | null
  // With no status of its own, the write keeps the latest one: publishing what is published.
  if ((data?._status ?? latest?._status) === 'published') return args
  const tenant = latest?.tenant

  if (isSeoOnly(user, tenant)) throw new Forbidden(req.t)
  return args
}

/** Empty values come and go between the draft and the published copy: they are not changes. */
const comparable = (value: unknown): unknown => {
  if (Array.isArray(value)) return value.length > 0 ? value.map(comparable) : undefined
  if (value && typeof value === 'object' && !(value instanceof Date)) {
    const entries = Object.entries(value)
      .map(([key, item]) => [key, comparable(item)] as const)
      .filter(([, item]) => item !== undefined)
      .sort(([a], [b]) => a.localeCompare(b))
    return entries.length > 0 ? Object.fromEntries(entries) : undefined
  }
  return value ?? undefined
}

const guardSeoWrites =
  (slug: CollectionSlug, contentFields: string[]): CollectionBeforeChangeHook =>
  async ({ data, originalDoc, operation, req }) => {
    if (operation !== 'update' || !isSeoOnly(req.user as User | null, originalDoc?.tenant)) {
      return data
    }
    // Restoring brings back old content as a whole.
    if (req.context.isRestoringVersion) throw new Forbidden(req.t)
    if (data._status !== 'published') return data

    const read = async (draft: boolean) =>
      (await req.payload.findByID({
        collection: slug,
        id: originalDoc.id,
        depth: 0,
        draft,
        overrideAccess: true,
        req,
      })) as unknown as Record<string, unknown>

    const live = await read(false)
    const latest = await read(true)
    // Documents created by scripts have no publication date; a save from the admin fills it in
    // on its own (populatePublishedAt), which is not someone's pending change.
    const ignored = live.publishedAt ? AUTHOR_FIELDS : [...AUTHOR_FIELDS, 'publishedAt']
    const content = (doc: Record<string, unknown>) =>
      JSON.stringify(
        comparable(
          Object.fromEntries(
            contentFields.filter((f) => !ignored.includes(f)).map((f) => [f, doc[f]]),
          ),
        ),
      )

    if (live._status !== 'published' || content(live) !== content(latest)) {
      // A public APIError: the admin shows the message (a field error would only name `_status`).
      throw new APIError(
        'Há conteúdo ainda não publicado neste documento. Salve como rascunho e peça a um editor ou admin para publicar.',
        400,
        undefined,
        true,
      )
    }
    return data
  }

const restrict = (collection: CollectionConfig): CollectionConfig => {
  const names: string[] = []
  const fields = lock(collection.fields, names)

  return {
    ...collection,
    fields,
    hooks: {
      ...collection.hooks,
      beforeOperation: [...(collection.hooks?.beforeOperation ?? []), forbidUnpublish],
      beforeChange: [
        guardSeoWrites(collection.slug as CollectionSlug, names),
        ...(collection.hooks?.beforeChange ?? []),
      ],
    },
  }
}

/** Must run after the plugins that add fields (tenant, version author), so they are locked too. */
export const seoRolePlugin: Plugin = (config) => ({
  ...config,
  collections: config.collections?.map((collection) =>
    COLLECTIONS.includes(collection.slug as CollectionSlug) ? restrict(collection) : collection,
  ),
})
