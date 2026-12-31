/** Helpers shared by the seeds of the Digio pages: rich text, links, media and documents. */
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import type { Payload } from 'payload'

import { skipAssets } from '../../utilities/contentSync'

const dir = path.resolve(process.cwd(), 'src/endpoints/seed/digio-assets')

export const node = (text: string, bold = false) => ({
  type: 'text',
  detail: 0,
  format: bold ? 1 : 0,
  mode: 'normal',
  style: '',
  text,
  version: 1,
})

export const block = (type: string, extra: Record<string, unknown>, children: unknown[]) => ({
  type,
  direction: 'ltr',
  format: '',
  indent: 0,
  version: 1,
  children,
  ...extra,
})

export const paragraph = (text: string, link?: { label: string; url: string }) => ({
  root: {
    type: 'root',
    direction: 'ltr',
    format: '',
    indent: 0,
    version: 1,
    children: [
      block('paragraph', { textFormat: 0 }, [node(text)]),
      // The link goes on its own line.
      ...(link
        ? [
            block('paragraph', { textFormat: 0 }, [
              {
                type: 'link',
                direction: 'ltr',
                format: '',
                indent: 0,
                version: 3,
                fields: { linkType: 'custom', newTab: false, url: link.url },
                children: [node(link.label)],
              },
            ]),
          ]
        : []),
    ],
  },
})

export const heading2 = (parts: [string, boolean][]) => ({
  root: {
    type: 'root',
    direction: 'ltr',
    format: '',
    indent: 0,
    version: 1,
    children: [
      block(
        'heading',
        { tag: 'h2' },
        parts.map(([text, bold]) =>
          text === '\n' ? { type: 'linebreak', version: 1 } : node(text, bold),
        ),
      ),
    ],
  },
})

export const custom = (label: string, url: string) => ({ type: 'custom' as const, label, url })

export const digioTenant = async (payload: Payload) => {
  const {
    docs: [tenant],
  } = await payload.find({ collection: 'tenants', where: { slug: { equals: 'digio' } }, limit: 1 })
  if (!tenant) throw new Error('Tenant digio not found')
  return tenant
}

export const tenantContent = (payload: Payload, tenant: { id: number }) => {
  /** Media of the tenant by file name (uploaded once; later runs reuse it, or replace it if the file changed). */
  const media = async (file: string, alt: string): Promise<number | undefined> => {
    const { docs } = await payload.find({
      collection: 'media',
      where: { and: [{ filename: { equals: file } }, { tenant: { equals: tenant.id } }] },
      limit: 1,
      depth: 0,
    })
    if (skipAssets()) {
      if (!docs[0]) payload.logger.warn(`Sem asset no ambiente (campo fica sem imagem): ${file}`)
      return docs[0]?.id
    }
    const data = await readFile(path.join(dir, file))
    const mimetype = file.endsWith('.mp4')
      ? 'video/mp4'
      : file.endsWith('.webp')
        ? 'image/webp'
        : file.endsWith('.jpg')
          ? 'image/jpeg'
          : 'image/png'
    if (docs[0]) {
      // Same name, different bytes: the file in the repository changed, so replace the stored one
      // (otherwise an updated asset never reaches an environment that already has the old one).
      if (docs[0].filesize !== data.byteLength) {
        await payload.update({
          collection: 'media',
          id: docs[0].id,
          data: {},
          file: { name: file, data, mimetype, size: data.byteLength },
        })
      }
      return docs[0].id
    }
    const doc = await payload.create({
      collection: 'media',
      data: { alt, tenant: tenant.id },
      file: { name: file, data, mimetype, size: data.byteLength },
    })
    return doc.id
  }

  /** Finds a document of the tenant by slug/question or creates it. */
  const ensure = async (
    collection: 'faqs' | 'posts' | 'categories',
    field: string,
    value: string,
    data: Record<string, unknown>,
  ) => {
    const { docs } = await payload.find({
      collection,
      where: { and: [{ [field]: { equals: value } }, { tenant: { equals: tenant.id } }] },
      limit: 1,
      depth: 0,
    })
    if (docs[0]) return docs[0].id
    const doc = await payload.create({
      collection,
      data: { ...data, tenant: tenant.id } as never,
    })
    return doc.id
  }

  return { media, ensure }
}
