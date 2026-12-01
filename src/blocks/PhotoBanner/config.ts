import type { Block } from 'payload'

import { iconField } from '../../fields/icon'
import { optionalLink } from '../../fields/optionalLink'
import { t } from '../../utilities/labels'

/** Full-width rounded photo: title on top, a list of highlights and a button at the bottom right. */
export const PhotoBanner: Block = {
  slug: 'photoBanner',
  interfaceName: 'PhotoBannerBlock',
  labels: {
    singular: t('Foto com atendimento', 'Photo with highlights'),
    plural: t('Fotos com atendimento', 'Photos with highlights'),
  },
  fields: [
    { name: 'eyebrow', label: t('Selo acima do título', 'Tag above the title'), type: 'text' },
    {
      name: 'heading',
      label: t('Título', 'Heading'),
      type: 'textarea',
      required: true,
      admin: {
        rows: 3,
        description: t(
          'Enter quebra a linha (no computador); **texto** fica em negrito.',
          'Enter adds a line break (on desktop); **text** is shown in bold.',
        ),
      },
    },
    { name: 'text', label: t('Texto', 'Text'), type: 'textarea' },
    {
      name: 'image',
      label: t('Foto', 'Photo'),
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'items',
      label: t('Destaques', 'Highlights'),
      type: 'array',
      maxRows: 4,
      fields: [
        iconField({ label: t('Ícone', 'Icon') }),
        { name: 'title', label: t('Título', 'Title'), type: 'text', required: true },
        { name: 'text', label: t('Texto', 'Text'), type: 'textarea' },
      ],
    },
    ...optionalLink(),
  ],
}
