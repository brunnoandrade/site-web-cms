import type { Block } from 'payload'

import { optionalLink } from '../../fields/optionalLink'
import { t } from '../../utilities/labels'

/** Image beside text, with a glow behind it. With two or more items, pill tabs switch them. */
export const MediaTabs: Block = {
  slug: 'mediaTabs',
  interfaceName: 'MediaTabsBlock',
  labels: {
    singular: t('Imagem e texto (abas)', 'Image and text (tabs)'),
    plural: t('Imagem e texto (abas)', 'Image and text (tabs)'),
  },
  fields: [
    {
      name: 'imageSide',
      label: t('Lado da imagem (computador)', 'Image side (desktop)'),
      type: 'select',
      defaultValue: 'left',
      required: true,
      options: [
        { label: t('Esquerda', 'Left'), value: 'left' },
        { label: t('Direita', 'Right'), value: 'right' },
      ],
    },
    {
      name: 'items',
      label: t('Conteúdos', 'Contents'),
      type: 'array',
      minRows: 1,
      maxRows: 4,
      admin: {
        description: t(
          'Com um só conteúdo, as abas não aparecem.',
          'With a single content the tabs are hidden.',
        ),
      },
      fields: [
        { name: 'tabLabel', label: t('Nome da aba', 'Tab name'), type: 'text' },
        {
          name: 'eyebrow',
          label: t('Texto acima do título', 'Text above the title'),
          type: 'text',
        },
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
        { name: 'note', label: t('Aviso legal', 'Legal note'), type: 'text' },
        ...optionalLink(),
        {
          name: 'image',
          label: t('Imagem', 'Image'),
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },
  ],
}
