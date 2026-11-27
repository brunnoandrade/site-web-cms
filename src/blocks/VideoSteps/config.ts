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
          'Opcional, 16:9. Toca uma vez, sem som, quando a seção aparece (a partir de 1024px) e para no último quadro.',
          'Optional, 16:9. Plays once, muted, when the section comes into view (from 1024px) and holds the last frame.',
        ),
      },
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
