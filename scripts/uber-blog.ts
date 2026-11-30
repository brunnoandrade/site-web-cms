/** WARNING: overwrites CMS content with the data of the old site; initial load only, never run it once editors own the content (docs/uber-conta.md).
 * Creates or updates the Uber Conta blog. Usage: npm run uber:blog [new]; with `new`, only creates
 * the posts the CMS does not have yet, without overwriting anything (body in src/endpoints/seed/uber-content.ts). */
import config from '@payload-config'
import { getPayload } from 'payload'

import { seedUberBlog } from '../src/endpoints/seed/uber-content'

const payload = await getPayload({ config })
await seedUberBlog(payload, { onlyNew: process.argv.includes('new') })
process.exit(0)
