import type { Block } from 'payload'

import { iconField } from '../../fields/icon'
import { link } from '../../fields/link'
import { t } from '../../utilities/labels'

/** Dark blue rounded banner with a centered highlight image (e.g. the Digio × Bradesco seal). */
export const Spotlight: Block = {
  slug: 'spotlight',
  interfaceName: 'SpotlightBlock',
  labels: {
    singular: t('Banner de destaque', 'Spotlight banner'),
    plural: t('Banners de destaque', 'Spotlight banners'),
  },
  fields: [
    {
      name: 'image',
      label: t('Imagem central (logos)', 'Center image (logos)'),
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'heading',
      label: t('Título', 'Heading'),
      type: 'textarea',
      required: true,
      admin: {
        rows: 4,
        description: t(
          'Enter quebra a linha; **texto** fica em negrito.',
          'Enter adds a line break; **text** is bold.',
        ),
      },
    },
    {
      name: 'keepCircle',
      label: t('Arte original Digio × Bradesco', 'Original Digio × Bradesco art'),
      type: 'checkbox',
      defaultValue: true,
      admin: {
        description: t(
          'Preserva o vermelho do círculo do Bradesco sob o brilho azul. Desmarque ao trocar a imagem por outra arte.',
          'Keeps the Bradesco circle red under the blue glow. Uncheck when using another art.',
        ),
      },
    },
    {
      name: 'features',
      label: t('Benefícios (ao lado do título)', 'Benefits (beside the heading)'),
      type: 'array',
      maxRows: 4,
      admin: {
        description: t(
          'Com benefícios, eles aparecem no lugar do texto e do botão.',
          'When filled, they replace the text and the button.',
        ),
      },
      fields: [
        iconField({ name: 'icon', label: t('Ícone', 'Icon'), defaultValue: 'bar-chart' } as never),
        { name: 'title', label: t('Título', 'Title'), type: 'text', required: true },
        { name: 'text', label: t('Texto', 'Text'), type: 'textarea' },
      ],
    },
    { name: 'text', label: t('Texto', 'Text'), type: 'textarea' },
    { name: 'enableLink', label: t('Com botão', 'With button'), type: 'checkbox' },
    iconField({
      name: 'buttonIcon',
      label: t('Ícone do botão', 'Button icon'),
      defaultValue: 'smartphone',
      admin: { condition: (_: unknown, s: { enableLink?: boolean }) => Boolean(s?.enableLink) },
    } as never),
    link({
      appearances: false,
      overrides: {
        admin: { condition: (_: unknown, s: { enableLink?: boolean }) => Boolean(s?.enableLink) },
      },
    }),
  ],
}
