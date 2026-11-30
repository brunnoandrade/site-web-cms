/**
 * WARNING: overwrites the help center questions and topics with the data of the current site
 * (initial load only; docs/central-de-ajuda-digio.md).
 * Usage: npm run digio:help [dry-run]
 */
import config from '@payload-config'
import { getPayload } from 'payload'

import { seedDigioHelp } from '../src/endpoints/seed/digio-help'
import { revalidateAllWeb } from '../src/utilities/revalidateWeb'

const dryRun = process.argv.includes('dry-run')
const payload = await getPayload({ config })
await seedDigioHelp(payload, { dryRun })
if (!dryRun) await revalidateAllWeb().catch(() => undefined)
process.exit(0)
