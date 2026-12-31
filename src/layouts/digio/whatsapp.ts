import type { Footer, Media, Page } from '@/payload-types'

export type PageWhatsapp = Page['whatsapp']

export type Whatsapp = {
  url: string
  mobileUrl: string
  qr: Media | null
}

const image = (media: Media | number | null | undefined) =>
  typeof media === 'object' ? (media ?? null) : null

/** The page's button over the property's (footer). Null: no address, no button. */
export const resolveWhatsapp = (
  footer: Partial<Footer>,
  page?: PageWhatsapp | null,
): Whatsapp | null => {
  const url = page?.url || footer.whatsappUrl || page?.mobileUrl || footer.whatsappMobileUrl
  if (!url) return null
  return {
    url,
    mobileUrl: page?.mobileUrl || footer.whatsappMobileUrl || url,
    // A page with its own desktop link never shows the footer's QR code: it leads elsewhere.
    qr: image(page?.qr) ?? (page?.url ? null : image(footer.whatsappQr)),
  }
}
