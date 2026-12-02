import type { CollectionConfig, PayloadRequest } from 'payload'

import { isSuperAdmin, superAdminOnly } from '../../access/roles'
import { BLOG_MIGRATION_TENANT, blogSource, STALE_AFTER_MS } from '../../wordpress/config'
import { t } from '../../utilities/labels'

const json = (body: unknown, status = 200) => Response.json(body, { status })

const allowed = (req: PayloadRequest) => isSuperAdmin(req.user)

/**
 * One document per run of the WordPress blog migration started from the posts list (see
 * src/components/admin/BlogMigration). Only the endpoints below write to it.
 */
export const BlogMigrations: CollectionConfig = {
  slug: 'blog-migrations',
  labels: {
    singular: t('Migração do blog', 'Blog migration'),
    plural: t('Migrações do blog', 'Blog migrations'),
  },
  access: {
    read: superAdminOnly,
    create: () => false,
    update: () => false,
    delete: superAdminOnly,
  },
  admin: {
    group: t('Blog', 'Blog'),
    useAsTitle: 'createdAt',
    // No screen of its own: the panel in the posts list shows the progress and the log.
    hidden: true,
  },
  fields: [
    {
      name: 'mode',
      label: t('Modo', 'Mode'),
      type: 'select',
      required: true,
      options: [
        { label: t('Simulação', 'Simulation'), value: 'simulate' },
        { label: t('Migração', 'Migration'), value: 'migrate' },
      ],
      admin: { readOnly: true },
    },
    { name: 'force', type: 'checkbox', defaultValue: false, admin: { readOnly: true } },
    {
      name: 'status',
      label: t('Situação', 'Status'),
      type: 'select',
      required: true,
      defaultValue: 'running',
      options: [
        { label: t('Em andamento', 'Running'), value: 'running' },
        { label: t('Concluída', 'Succeeded'), value: 'succeeded' },
        {
          label: t('Concluída com pendências', 'Completed with problems'),
          value: 'completed-with-problems',
        },
        { label: t('Falhou', 'Failed'), value: 'failed' },
        { label: t('Interrompida', 'Interrupted'), value: 'interrupted' },
      ],
      admin: { readOnly: true },
    },
    { name: 'startedBy', type: 'relationship', relationTo: 'users', admin: { readOnly: true } },
    { name: 'finishedAt', type: 'date', admin: { readOnly: true } },
    { name: 'log', label: t('Registro', 'Log'), type: 'textarea', admin: { readOnly: true } },
    { name: 'report', label: t('Relatório', 'Report'), type: 'json', admin: { readOnly: true } },
  ],
  endpoints: [
    {
      // GET /api/blog-migrations/status: what the posts list panel shows and polls.
      path: '/status',
      method: 'get',
      handler: async (req) => {
        if (!allowed(req)) return json({ enabled: false })

        const { docs } = await req.payload.find({
          collection: 'blog-migrations',
          limit: 1,
          sort: '-createdAt',
          depth: 0,
          overrideAccess: true,
        })
        let latest = docs[0] ?? null
        // The server restarted while it was running: nothing is updating it any more.
        if (
          latest?.status === 'running' &&
          Date.now() - new Date(latest.updatedAt).getTime() > STALE_AFTER_MS
        ) {
          latest = await req.payload.update({
            collection: 'blog-migrations',
            id: latest.id,
            data: { status: 'interrupted', finishedAt: new Date().toISOString() },
            overrideAccess: true,
            context: { disableRevalidate: true },
          })
        }
        // The panel only shows when this property is the one selected in the admin.
        const { docs: tenants } = await req.payload.find({
          collection: 'tenants',
          where: { slug: { equals: BLOG_MIGRATION_TENANT } },
          limit: 1,
          depth: 0,
          overrideAccess: true,
          select: { slug: true },
        })
        return json({
          enabled: true,
          tenant: BLOG_MIGRATION_TENANT,
          tenantID: tenants[0]?.id ?? null,
          source: blogSource(),
          latest: latest && {
            id: latest.id,
            mode: latest.mode,
            status: latest.status,
            createdAt: latest.createdAt,
            finishedAt: latest.finishedAt,
            log: latest.log,
          },
        })
      },
    },
    {
      // POST /api/blog-migrations/start  { mode: 'simulate' | 'migrate', force?: boolean }
      path: '/start',
      method: 'post',
      handler: async (req) => {
        if (!allowed(req)) return json({ error: 'Não autorizado.' }, 403)

        const body = (await req.json?.().catch(() => null)) as {
          mode?: string
          force?: boolean
        } | null
        if (body?.mode !== 'simulate' && body?.mode !== 'migrate') {
          return json({ error: 'Modo inválido.' }, 400)
        }

        const { docs } = await req.payload.find({
          collection: 'blog-migrations',
          where: { status: { equals: 'running' } },
          limit: 1,
          depth: 0,
          overrideAccess: true,
        })
        const running = docs[0]
        if (running && Date.now() - new Date(running.updatedAt).getTime() <= STALE_AFTER_MS) {
          return json({ error: 'Já existe uma migração em andamento.' }, 409)
        }
        if (running) {
          await req.payload.update({
            collection: 'blog-migrations',
            id: running.id,
            data: { status: 'interrupted', finishedAt: new Date().toISOString() },
            overrideAccess: true,
            context: { disableRevalidate: true },
          })
        }

        const force = body.force === true
        const doc = await req.payload.create({
          collection: 'blog-migrations',
          data: { mode: body.mode, force, status: 'running', startedBy: req.user!.id },
          overrideAccess: true,
        })

        // Loaded on demand: jsdom and the converter are not needed to render the admin.
        const { runBlogMigration } = await import('../../wordpress/run')
        void runBlogMigration(req.payload, { id: doc.id, dryRun: body.mode === 'simulate', force })

        return json({ id: doc.id }, 202)
      },
    },
  ],
}
