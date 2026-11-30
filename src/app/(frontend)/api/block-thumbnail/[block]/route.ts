import { readFile } from 'node:fs/promises'
import path from 'node:path'

import config from '@payload-config'
import type { NextRequest } from 'next/server'
import { getPayload } from 'payload'

import { blockPicture } from '@/lib/designSystem/blockThumbnails'

/** Theme of the property selected in the admin (the multi-tenant plugin keeps its ID in a cookie). */
const selectedTheme = async (id: string | undefined) => {
  if (!id || !/^\d+$/.test(id)) return null
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'tenants',
    where: { id: { equals: Number(id) } },
    depth: 0,
    limit: 1,
    pagination: false,
    select: { themePreset: true },
    overrideAccess: false,
  })
  return docs[0]?.themePreset
}

/**
 * Picture of a block shared by themes in the "add block" drawer: the one of the selected property.
 * The file is sent itself, never cached: the address is the same for every property, and browsers
 * reuse a redirected image while the admin page stays open.
 */
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ block: string }> },
): Promise<Response> {
  const { block } = await params
  const picture = blockPicture(block, await selectedTheme(req.cookies.get('payload-tenant')?.value))
  if (!picture) return new Response('Não encontrado.', { status: 404 })

  // The address comes from the manifest (never from the request), with a version query.
  const file = path.join(process.cwd(), 'public', picture.split('?')[0])
  return new Response(new Uint8Array(await readFile(file)), {
    headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'no-store' },
  })
}
