import type { Block } from 'payload'

import { iconField } from '../../fields/icon'
import { link } from '../../fields/link'
import { t } from '../../utilities/labels'

type Sibling = { enableLink?: boolean }

/** Large feature cards ("Tudo o que você precisa"): the first is wide, the others are tall; from
 * the third card on, the row scrolls with arrows. */
export const Showcase: Block = {
  slug: 'showcase',
  interfaceName: 'ShowcaseBlock',
  labels: {
    singular: t('Cards de destaque', 'Feature showcase'),
    plural: t('Cards de destaque', 'Feature showcases'),
  },
  fields: [
    {
      name: 'heading',
      label: t('Título da seção', 'Section heading'),
      type: 'textarea',
      admin: {
        rows: 2,
        description: t(
          'Enter quebra a linha; **texto** fica em negrito.',
          'Enter adds a line break; **text** is shown in bold.',
        ),
      },
    },
    { name: 'enableSectionLink', label: t('Botão da seção', 'Section button'), type: 'checkbox' },
    link({
      appearances: false,
      overrides: {
        name: 'sectionLink',
        admin: {
          condition: (_: unknown, siblingData: { enableSectionLink?: boolean }) =>
            Boolean(siblingData?.enableSectionLink),
        },
      },
    }),
    {
      name: 'items',
      label: t('Cards', 'Cards'),
      type: 'array',
      minRows: 1,
      maxRows: 8,
      fields: [
        { name: 'eyebrow', label: t('Rótulo (card largo)', 'Label (wide card)'), type: 'text' },
        iconField({ label: t('Ícone (card largo)', 'Icon (wide card)') }),
        {
          name: 'title',
          label: t('Título', 'Title'),
          type: 'textarea',
          required: true,
          admin: { rows: 2 },
        },
        { name: 'text', label: t('Texto', 'Text'), type: 'textarea' },
        { name: 'image', label: t('Imagem', 'Image'), type: 'upload', relationTo: 'media' },
        {
          name: 'background',
          label: t('Cor do card', 'Card color'),
          type: 'select',
          defaultValue: 'lilac',
          options: [
            { label: t('Cinza claro', 'Light grey'), value: 'lilac' },
            { label: t('Azul-acinzentado', 'Mist blue'), value: 'mist' },
            { label: t('Azul-marinho', 'Navy'), value: 'navy' },
            { label: t('Branco', 'White'), value: 'white' },
          ],
        },
        { name: 'enableLink', label: t('Com link', 'With link'), type: 'checkbox' },
        link({
          appearances: false,
          overrides: {
            admin: {
              condition: (_: unknown, siblingData: Sibling) => Boolean(siblingData?.enableLink),
            },
          },
        }),
      ],
    },
  ],
}
