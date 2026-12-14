import { describe, expect, it } from 'vitest'

import {
  appRole,
  isAdminHost,
  isAdminHostAllowed,
  isInternalCall,
  isPublicApiPath,
  isRevalidatePath,
} from './adminHost'

describe('isAdminHostAllowed', () => {
  it('allows every host when ADMIN_HOST is empty', () => {
    expect(isAdminHostAllowed('digio.com.br', undefined)).toBe(true)
    expect(isAdminHostAllowed('digio.com.br', '')).toBe(true)
    expect(isAdminHostAllowed('digio.com.br', '  ')).toBe(true)
  })

  it('allows only the configured host', () => {
    expect(isAdminHostAllowed('admin.digio.com.br', 'admin.digio.com.br')).toBe(true)
    expect(isAdminHostAllowed('digio.com.br', 'admin.digio.com.br')).toBe(false)
    expect(isAdminHostAllowed('uberconta.com.br', 'admin.digio.com.br')).toBe(false)
  })

  it('ignores case and, without a port in ADMIN_HOST, the request port', () => {
    expect(isAdminHostAllowed('Admin.Digio.com.br:8443', 'admin.digio.com.br')).toBe(true)
  })

  it('requires the port when ADMIN_HOST has one', () => {
    expect(isAdminHostAllowed('localhost:3000', 'localhost:3000')).toBe(true)
    expect(isAdminHostAllowed('localhost:3001', 'localhost:3000')).toBe(false)
    expect(isAdminHostAllowed('localhost', 'localhost:3000')).toBe(false)
  })

  it('does not match a host that only ends with the configured one', () => {
    expect(isAdminHostAllowed('evil-admin.digio.com.br', 'admin.digio.com.br')).toBe(false)
  })
})

describe('isAdminHost', () => {
  it('is false when ADMIN_HOST is not set', () => {
    expect(isAdminHost('localhost:3000', undefined)).toBe(false)
  })

  it('is true only for the admin host', () => {
    expect(isAdminHost('admin.digio.com.br', 'admin.digio.com.br')).toBe(true)
    expect(isAdminHost('digio.com.br', 'admin.digio.com.br')).toBe(false)
  })
})

describe('isPublicApiPath', () => {
  it('allows the probes and the help suggestions', () => {
    for (const path of ['/api/health', '/api/health/', '/api/health/ready', '/api/help-suggest'])
      expect(isPublicApiPath(path)).toBe(true)
  })

  it('keeps Payload REST routes for the admin host', () => {
    for (const path of [
      '/api/users/login',
      '/api/pages',
      '/api/media',
      '/api/graphql',
      '/api/revalidate',
      '/api/health/x',
      '/api/',
    ])
      expect(isPublicApiPath(path)).toBe(false)
  })
})

describe('isRevalidatePath', () => {
  it('matches the webhook with and without trailing slash', () => {
    expect(isRevalidatePath('/api/revalidate')).toBe(true)
    expect(isRevalidatePath('/api/revalidate/')).toBe(true)
    expect(isRevalidatePath('/api/revalidate/x')).toBe(false)
  })
})

describe('isInternalCall', () => {
  const internal = 'http://site-web:3000'

  it('accepts a request addressed to the internal Service', () => {
    expect(isInternalCall('site-web:3000', 'site-web:3000', internal)).toBe(true)
    expect(isInternalCall('Site-Web:3000', null, internal)).toBe(true)
  })

  it('refuses public hosts, including a forged Host behind the ingress', () => {
    expect(isInternalCall('digio.com.br', 'digio.com.br', internal)).toBe(false)
    expect(isInternalCall('site-web:3000', 'digio.com.br', internal)).toBe(false)
    expect(isInternalCall('digio.com.br', 'site-web:3000', internal)).toBe(false)
  })

  it('refuses everything without WEB_INTERNAL_URL', () => {
    expect(isInternalCall('site-web:3000', null, undefined)).toBe(false)
    expect(isInternalCall('site-web:3000', null, '')).toBe(false)
  })
})

describe('appRole', () => {
  it('serves everything when APP_ROLE is empty', () => {
    expect(appRole(undefined)).toBe('all')
    expect(appRole(' ')).toBe('all')
  })

  it('reads the role, treating an unknown value as web', () => {
    expect(appRole('Admin')).toBe('admin')
    expect(appRole('web')).toBe('web')
    expect(appRole('admn')).toBe('web')
  })
})
