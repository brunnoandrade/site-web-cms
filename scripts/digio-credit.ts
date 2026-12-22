/**
 * WARNING: overwrites CMS content (initial load only; docs/digio-credito-do-trabalhador.md).
 * Builds the Digio "Crédito do Trabalhador" page. Usage: npm run digio:credit
 */
import config from '@payload-config'
import { getPayload } from 'payload'

import { assertContentSyncAllowed } from '../src/utilities/contentSync'

import { seedDigioCredit } from '../src/endpoints/seed/digio-credit'
import { revalidateAllWeb } from '../src/utilities/revalidateWeb'

assertContentSyncAllowed('digio:credit')

const payload = await getPayload({ config })
await seedDigioCredit(payload)
await revalidateAllWeb().catch(() => undefined)
payload.logger.info('Digio "Crédito do Trabalhador" page updated')
process.exit(0)
