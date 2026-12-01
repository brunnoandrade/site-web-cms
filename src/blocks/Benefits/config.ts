import type { Block } from 'payload'

import { iconField } from '../../fields/icon'
import { optionalLink } from '../../fields/optionalLink'
import { t } from '../../utilities/labels'

/** Cards with icon, title and text: a row of tall cards ("Vantagens") or a grid ("Condições"). */
export const Benefits: Block = {
  slug: 'benefits',
  interfaceName: 'BenefitsBlock',
  labels: {
    singular: t('Vantagens e condições', 'Benefits and terms'),
    plural: t('Vantagens e condições', 'Benefits and terms'),
  },
  fields: [
    {
      name: 'layout',
      label: t('Formato', 'Layout'),
      type: 'select',
      defaultValue: 'row',
      required: true,
      options: [
        { label: t('Fileira de cards altos', 'Row of tall cards'), value: 'row' },
        { label: t('Grade de 3 colunas', 'Three-column grid'), value: 'grid' },
      ],
    },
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
    {
      name: 'items',
      label: t('Cards', 'Cards'),
      type: 'array',
      minRows: 1,
      maxRows: 9,
      fields: [
        { name: 'title', label: t('Título', 'Title'), type: 'text', required: true },
        { name: 'text', label: t('Texto', 'Text'), type: 'textarea' },
        iconField({ label: t('Ícone (quadrado no topo)', 'Icon (square on top)') }),
        {
          name: 'tone',
          label: t('Cor do card (fileira)', 'Card color (row)'),
          type: 'select',
          defaultValue: 'white',
          options: [
            { label: t('Branco', 'White'), value: 'white' },
            { label: t('Cinza claro', 'Light grey'), value: 'grey' },
            { label: t('Azul', 'Blue'), value: 'blue' },
            { label: t('Azul-marinho', 'Navy'), value: 'navy' },
            { label: t('Escuro (imagem com texto branco)', 'Dark (white text)'), value: 'dark' },
          ],
        },
        {
          name: 'image',
          label: t('Imagem de fundo (fileira)', 'Background image (row)'),
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
    ...optionalLink(),
    { name: 'note', label: t('Aviso legal', 'Legal note'), type: 'text' },
  ],
}
