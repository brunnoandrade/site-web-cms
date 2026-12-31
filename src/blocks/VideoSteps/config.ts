import type { Block } from 'payload'

import { iconField } from '../../fields/icon'
import { link } from '../../fields/link'
import { t } from '../../utilities/labels'

/** Dark rounded section over a looping video: tag, title, numbered steps and a button. */
export const VideoSteps: Block = {
  slug: 'videoSteps',
  interfaceName: 'VideoStepsBlock',
  labels: {
    singular: t('Vídeo com passos', 'Video with steps'),
    plural: t('Vídeos com passos', 'Videos with steps'),
  },
  fields: [
    { name: 'eyebrow', label: t('Selo acima do título', 'Tag above the title'), type: 'text' },
    {
      name: 'heading',
      label: t('Título', 'Heading'),
      type: 'textarea',
      required: true,
      admin: {
        rows: 4,
        description: t(
          'Enter quebra a linha (no computador); **texto** fica em negrito.',
          'Enter adds a line break (on desktop); **text** is shown in bold.',
        ),
      },
    },
    {
      name: 'image',
      label: t('Imagem', 'Image'),
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: {
        description: t(
          'Último quadro do vídeo (16:9): aparece no celular, com "reduzir movimento" e se o vídeo falhar.',
          'Last frame of the video (16:9): shown on phones, with "reduce motion" and if the video fails.',
        ),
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
          'Opcional, 16:9. Repete sem parar, sem som, enquanto a seção está na tela (a partir de 1024px).',
          'Optional, 16:9. Loops, muted, while the section is in view (from 1024px).',
        ),
      },
    },
    {
      type: 'collapsible',
      label: t('Versão do celular (opcional)', 'Phone version (optional)'),
      admin: { initCollapsed: true },
      fields: [
        {
          name: 'mobileImage',
          label: t('Imagem no celular', 'Phone image'),
          type: 'upload',
          relationTo: 'media',
          admin: {
            description: t(
              'Abaixo de 1024px, no lugar da imagem do computador.',
              'Below 1024px, instead of the desktop image.',
            ),
          },
        },
        {
          name: 'mobileVideo',
          label: t('Vídeo no celular', 'Phone video'),
          type: 'upload',
          relationTo: 'media',
          filterOptions: { mimeType: { in: ['video/mp4', 'video/webm'] } },
          admin: {
            description: t(
              'Sobre a imagem do celular (obrigatória), em corte quadrado: use o último quadro como imagem. Repete sem parar, sem som, enquanto está na tela.',
              'Over the phone image (required), cropped square: use its last frame as the image. Loops, muted, while in view.',
            ),
          },
        },
        {
          name: 'mobileText',
          label: t('Texto no celular', 'Phone text'),
          type: 'textarea',
          admin: {
            rows: 2,
            description: t(
              'Se preenchido, aparece no lugar dos passos abaixo de 1024px.',
              'When filled, it replaces the steps below 1024px.',
            ),
          },
        },
        {
          name: 'mobileLabel',
          label: t('Texto do botão no celular', 'Phone button text'),
          type: 'text',
          admin: {
            description: t('Vazio: o mesmo do computador.', 'Empty: same as on desktop.'),
          },
        },
      ],
    },
    {
      name: 'steps',
      label: t('Passos', 'Steps'),
      type: 'array',
      maxRows: 4,
      fields: [
        iconField({ label: t('Ícone', 'Icon') }),
        {
          name: 'text',
          label: t('Texto', 'Text'),
          type: 'textarea',
          required: true,
          admin: { rows: 2 },
        },
      ],
    },
    { name: 'enableLink', label: t('Com botão', 'With button'), type: 'checkbox' },
    link({
      appearances: false,
      overrides: {
        admin: {
          description: t(
            'Link para o WhatsApp (wa.me ou whatsapp.com) ganha o ícone do WhatsApp.',
            'A WhatsApp link (wa.me or whatsapp.com) gets the WhatsApp icon.',
          ),
          condition: (_: unknown, siblingData: { enableLink?: boolean }) =>
            Boolean(siblingData?.enableLink),
        },
      },
    }),
  ],
}
