import type { Tab } from 'payload'

import { t } from '../utilities/labels'

/**
 * The floating WhatsApp button on one page (Digio layout). Empty fields use the ones of the
 * property's footer (see layouts/digio/whatsapp.ts).
 */
export const whatsappTab: Tab = {
  label: 'WhatsApp',
  // A landing page has no footer, so no button.
  admin: { condition: (data) => data?.template !== 'landing' },
  fields: [
    {
      name: 'whatsapp',
      type: 'group',
      label: t('Botão do WhatsApp desta página', 'WhatsApp button of this page'),
      admin: {
        description: t(
          'Layout Digio. Campo vazio usa o do rodapé.',
          'Digio layout. An empty field uses the footer one.',
        ),
      },
      fields: [
        { name: 'url', type: 'text', label: t('Link no computador', 'Desktop link') },
        { name: 'mobileUrl', type: 'text', label: t('Link no celular', 'Phone link') },
        {
          name: 'qr',
          type: 'upload',
          relationTo: 'media',
          label: t('Imagem do QR code (computador)', 'QR code image (desktop)'),
          admin: {
            description: t(
              'Deve levar ao mesmo destino do link no computador.',
              'Must lead to the same address as the desktop link.',
            ),
          },
        },
      ],
    },
  ],
}
