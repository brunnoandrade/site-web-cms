import type { Block } from 'payload'

import { iconField } from '../../fields/icon'
import { link } from '../../fields/link'
import { t } from '../../utilities/labels'

/** "Seu banco na palma da mão": photo with floating chips, avatars, title, features and button. */
export const AppPromo: Block = {
  slug: 'appPromo',
  interfaceName: 'AppPromoBlock',
  labels: {
    singular: t('App (foto e benefícios)', 'App (photo and benefits)'),
    plural: t('App', 'App'),
  },
  fields: [
    {
      name: 'image',
      label: t('Foto', 'Photo'),
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'chips',
      label: t('Etiquetas sobre a foto', 'Chips over the photo'),
      type: 'array',
      maxRows: 3,
      admin: {
        description: t(
          'Até 3, posicionadas na ordem: topo, esquerda e base. Deixe vazio se já estiverem na imagem.',
          'Up to 3, placed in order: top, left and bottom. Leave empty if they are already in the image.',
        ),
      },
      fields: [
        { name: 'label', label: t('Texto', 'Text'), type: 'text', required: true },
        iconField({ label: t('Ícone', 'Icon') }),
        {
          name: 'tone',
          label: t('Cor', 'Color'),
          type: 'select',
          defaultValue: 'light',
          options: [
            { label: t('Claro', 'Light'), value: 'light' },
            { label: t('Azul', 'Blue'), value: 'blue' },
            { label: t('Branco', 'White'), value: 'white' },
          ],
        },
      ],
    },
    {
      name: 'avatars',
      label: t('Faixa de avatares (ex.: "3k+")', 'Avatar strip (e.g. "3k+")'),
      type: 'upload',
      relationTo: 'media',
    },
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
    {
      name: 'features',
      label: t('Benefícios', 'Benefits'),
      type: 'array',
      maxRows: 5,
      fields: [
        iconField({ label: t('Ícone', 'Icon') }),
        { name: 'title', label: t('Título', 'Title'), type: 'text', required: true },
        { name: 'text', label: t('Texto', 'Text'), type: 'textarea' },
      ],
    },
    { name: 'enableLink', label: t('Com botão', 'With button'), type: 'checkbox' },
    link({
      appearances: false,
      overrides: {
        admin: { condition: (_: unknown, s: { enableLink?: boolean }) => Boolean(s?.enableLink) },
      },
    }),
  ],
}
