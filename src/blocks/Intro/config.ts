import type { Block } from 'payload'

import { optionalLink } from '../../fields/optionalLink'
import { t } from '../../utilities/labels'

/** White section: title and summary on the left, text and button on the right, wide image below. */
export const Intro: Block = {
  slug: 'intro',
  interfaceName: 'IntroBlock',
  labels: {
    singular: t('Texto com foto larga', 'Text with wide photo'),
    plural: t('Textos com foto larga', 'Texts with wide photo'),
  },
  fields: [
    { name: 'eyebrow', label: t('Texto acima do título', 'Text above the title'), type: 'text' },
    {
      name: 'heading',
      label: t('Título', 'Heading'),
      type: 'textarea',
      required: true,
      admin: {
        rows: 2,
        description: t(
          'Enter quebra a linha (no computador); **texto** fica em negrito.',
          'Enter adds a line break (on desktop); **text** is shown in bold.',
        ),
      },
    },
    { name: 'summary', label: t('Resumo (abaixo do título)', 'Summary'), type: 'textarea' },
    {
      name: 'text',
      label: t('Texto (coluna da direita)', 'Text (right column)'),
      type: 'textarea',
    },
    ...optionalLink(),
    { name: 'image', label: t('Foto larga', 'Wide photo'), type: 'upload', relationTo: 'media' },
  ],
}
