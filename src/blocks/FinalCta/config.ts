import type { Block } from 'payload'

import { link } from '../../fields/link'
import { t } from '../../utilities/labels'

/** Closing call to action over a light-to-blue gradient with the brand watermark; the footer continues it. */
export const FinalCta: Block = {
  slug: 'finalCta',
  interfaceName: 'FinalCtaBlock',
  labels: {
    singular: t('Chamada final', 'Final call to action'),
    plural: t('Chamadas finais', 'Final calls to action'),
  },
  fields: [
    {
      name: 'heading',
      label: t('Título', 'Heading'),
      type: 'textarea',
      required: true,
      admin: {
        rows: 2,
        description: t(
          'Enter quebra a linha; **texto** fica em negrito.',
          'Enter adds a line break; **text** is bold.',
        ),
      },
    },
    { name: 'text', label: t('Texto', 'Text'), type: 'text' },
    {
      name: 'watermark',
      label: t('Marca d’água', 'Watermark'),
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: t(
          'Opcional, imagem branca com fundo transparente (PNG ou WebP). Sem ela, vale a logo da Digio.',
          'Optional white image with transparent background (PNG or WebP). Defaults to the Digio logo.',
        ),
      },
    },
    // Optional: without it the section shows only title and text.
    link({ appearances: false, required: false }),
  ],
}
