import type { Block } from 'payload'

import { optionalLink } from '../../fields/optionalLink'
import { t } from '../../utilities/labels'

/** Numbered steps on the left (one open at a time) and the picture of the open step on the right. */
export const StepsPanel: Block = {
  slug: 'stepsPanel',
  interfaceName: 'StepsPanelBlock',
  labels: {
    singular: t('Passos numerados', 'Numbered steps'),
    plural: t('Passos numerados', 'Numbered steps'),
  },
  fields: [
    { name: 'eyebrow', label: t('Texto acima do título', 'Text above the title'), type: 'text' },
    {
      name: 'heading',
      label: t('Título', 'Heading'),
      type: 'textarea',
      admin: {
        rows: 2,
        description: t(
          'Opcional. **texto** fica em negrito.',
          'Optional. **text** is shown in bold.',
        ),
      },
    },
    { name: 'intro', label: t('Texto de apoio', 'Intro text'), type: 'text' },
    {
      name: 'steps',
      label: t('Passos', 'Steps'),
      type: 'array',
      minRows: 1,
      maxRows: 6,
      fields: [
        { name: 'title', label: t('Título', 'Title'), type: 'text', required: true },
        { name: 'text', label: t('Texto', 'Text'), type: 'textarea' },
        {
          name: 'image',
          label: t('Imagem do passo', 'Step image'),
          type: 'upload',
          relationTo: 'media',
          admin: {
            description: t(
              'Quase quadrada (532×571). Sem imagem, vale a do primeiro passo.',
              'Almost square (532×571). Without it the first step image is used.',
            ),
          },
        },
      ],
    },
    ...optionalLink(),
  ],
}
