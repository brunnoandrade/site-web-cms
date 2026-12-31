import { describe, expect, it } from 'vitest'

import type { Media } from '@/payload-types'

import { resolveWhatsapp } from './whatsapp'

const qr = { id: 1 } as Media
const footer = { whatsappUrl: 'https://d', whatsappMobileUrl: 'https://m', whatsappQr: qr }

describe('resolveWhatsapp', () => {
  it('uses the footer when the page has nothing', () => {
    expect(resolveWhatsapp(footer, {})).toEqual({ url: 'https://d', mobileUrl: 'https://m', qr })
  })

  it('lets the page replace each link', () => {
    expect(resolveWhatsapp(footer, { mobileUrl: 'https://pm' })).toEqual({
      url: 'https://d',
      mobileUrl: 'https://pm',
      qr,
    })
  })

  it('drops the footer QR code when the page has another desktop link', () => {
    expect(resolveWhatsapp(footer, { url: 'https://pd' })?.qr).toBeNull()
  })

  it('has no button without any address', () => {
    expect(resolveWhatsapp({}, null)).toBeNull()
  })
})
