import { URLS } from './digio-links'

/** Floating WhatsApp button: same values in the footer and in the "WhatsApp" tab of the pages. */
export const digioWhatsapp = async (
  media: (file: string, alt: string) => Promise<number | undefined>,
) => ({
  url: URLS.whatsappFloating,
  mobileUrl: URLS.whatsappFloatingMobile,
  qr: await media('whatsapp-qr.png', 'QR code do WhatsApp do Digio'),
})
