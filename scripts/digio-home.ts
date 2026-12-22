/**
 * WARNING: overwrites CMS content (initial load only; docs/digio-home-v2.md).
 * Builds the Digio home in the new layout. Usage: npm run digio:home
 */
import config from '@payload-config'
import { getPayload } from 'payload'

import { assertContentSyncAllowed } from '../src/utilities/contentSync'

import { seedDigioHome } from '../src/endpoints/seed/digio-home'
import { revalidateAllWeb } from '../src/utilities/revalidateWeb'

assertContentSyncAllowed('digio:home')

const payload = await getPayload({ config })
await seedDigioHome(payload)
await revalidateAllWeb().catch(() => undefined)
payload.logger.info('Digio home updated')
process.exit(0)
