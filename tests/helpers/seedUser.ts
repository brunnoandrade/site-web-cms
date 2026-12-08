import { randomBytes } from 'node:crypto'

import { getPayload } from 'payload'
import config from '../../src/payload.config.js'

export const testUser = {
  // One account per Playwright worker: each worker draws its own password, so a shared e-mail let
  // one spec file recreate the user under another's feet and its login failed.
  email: `e2e-admin-${process.env.TEST_WORKER_INDEX ?? 0}@digio.local`,
  // Random per run (or E2E_ADMIN_PASSWORD); the user is created and removed by these helpers.
  password: process.env.E2E_ADMIN_PASSWORD || `E2e-${randomBytes(12).toString('hex')}!`,
}

/**
 * Seeds a test user for e2e admin tests.
 */
export async function seedTestUser(): Promise<void> {
  const payload = await getPayload({ config })

  // Delete existing test user if any
  await payload.delete({
    collection: 'users',
    where: {
      email: {
        equals: testUser.email,
      },
    },
  })

  // Create fresh test user
  // Root user: users without roles cannot open the admin panel.
  await payload.create({
    collection: 'users',
    data: { ...testUser, roles: ['root'] },
  })
}

/**
 * Cleans up test user after tests
 */
export async function cleanupTestUser(): Promise<void> {
  const payload = await getPayload({ config })

  await payload.delete({
    collection: 'users',
    where: {
      email: {
        equals: testUser.email,
      },
    },
  })
}

/**
 * Removes a page the admin created just by opening "create" (the draft autosave stores a blank one).
 */
export async function deletePage(id: number | string): Promise<void> {
  const payload = await getPayload({ config })

  await payload.delete({ collection: 'pages', id, context: { disableRevalidate: true } })
}
