import type { Block } from 'payload'

import { link } from '../../fields/link'
import { t } from '../../utilities/labels'

/** Dark rounded section with a pill tab switcher ("Cartão de Crédito" / "Conta Digital"). */
export const Tabs: Block = {
  slug: 'tabs',
  interfaceName: 'TabsBlock',
  labels: {
    singular: t('Abas com imagem', 'Image tabs'),
    plural: t('Abas com imagem', 'Image tabs'),
  },
  fields: [
    {
      name: 'ariaLabel',
      label: t('Nome do grupo de abas (leitores de tela)', 'Tab group name (screen readers)'),
      type: 'text',
      defaultValue: 'Produtos',
    },
    {
      name: 'tabs',
      label: t('Abas', 'Tabs'),
      type: 'array',
      minRows: 1,
      maxRows: 4,
      fields: [
        { name: 'label', label: t('Nome da aba', 'Tab name'), type: 'text', required: true },
        {
          name: 'heading',
          label: t('Título', 'Heading'),
          type: 'textarea',
          required: true,
          admin: {
            rows: 2,
            description: t('**texto** fica em negrito.', '**text** is shown in bold.'),
          },
        },
        { name: 'text', label: t('Texto', 'Text'), type: 'textarea' },
        {
          name: 'image',
          label: t('Imagem', 'Image'),
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'imageMobile',
          label: t('Imagem (celular)', 'Image (mobile)'),
          type: 'upload',
          relationTo: 'media',
          admin: {
            description: t('Opcional; usada abaixo de 1024px.', 'Optional; used under 1024px.'),
          },
        },
        {
          name: 'video',
          label: t('Vídeo (computador)', 'Video (desktop)'),
          type: 'upload',
          relationTo: 'media',
          filterOptions: { mimeType: { in: ['video/mp4', 'video/webm'] } },
          admin: {
            description: t(
              'Opcional, proporção 16:9. Toca em loop e sem som a partir de 1024px, só enquanto a aba está aberta; a imagem acima aparece enquanto ele carrega e abaixo de 1024px.',
              'Optional, 16:9. Plays muted in a loop from 1024px, only while the tab is open; the image above shows while it loads and under 1024px.',
            ),
          },
        },
        {
          name: 'videoMobile',
          label: t('Vídeo (celular)', 'Video (mobile)'),
          type: 'upload',
          relationTo: 'media',
          filterOptions: { mimeType: { in: ['video/mp4', 'video/webm'] } },
          admin: {
            description: t(
              'Opcional, vertical 9:16. Toca em loop e sem som abaixo de 1024px, só enquanto a aba está aberta; sem ele, o celular mostra só a imagem.',
              'Optional, vertical 9:16. Plays muted in a loop under 1024px, only while the tab is open; without it, phones show the image only.',
            ),
          },
        },
        { name: 'enableLink', label: t('Com botão', 'With button'), type: 'checkbox' },
        link({
          appearances: false,
          overrides: {
            admin: {
              condition: (_: unknown, siblingData: { enableLink?: boolean }) =>
                Boolean(siblingData?.enableLink),
            },
          },
        }),
      ],
    },
  ],
}
