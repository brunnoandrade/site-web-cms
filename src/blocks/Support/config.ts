import type { Block } from 'payload'

import { iconField } from '../../fields/icon'
import { link } from '../../fields/link'
import { optionalLink } from '../../fields/optionalLink'
import { t } from '../../utilities/labels'

/** Dark section: call to talk on the left and one card per service channel on the right. */
export const Support: Block = {
  slug: 'support',
  interfaceName: 'SupportBlock',
  labels: {
    singular: t('Canais de atendimento', 'Support channels'),
    plural: t('Canais de atendimento', 'Support channels'),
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
        description: t('**texto** fica em negrito.', '**text** is shown in bold.'),
      },
    },
    { name: 'text', label: t('Texto', 'Text'), type: 'textarea' },
    {
      name: 'highlight',
      label: t('Canal em destaque (acima do botão)', 'Highlighted channel'),
      type: 'group',
      fields: [
        { name: 'title', label: t('Nome', 'Name'), type: 'text' },
        { name: 'text', label: t('Horário ou detalhe', 'Hours or detail'), type: 'text' },
        {
          name: 'url',
          label: t(
            'Endereço (o canal inteiro vira link)',
            'Address (the whole channel links to it)',
          ),
          type: 'text',
        },
      ],
    },
    ...optionalLink(),
    {
      name: 'channels',
      label: t('Canais', 'Channels'),
      type: 'array',
      minRows: 1,
      maxRows: 8,
      fields: [
        iconField({ label: t('Ícone', 'Icon') }),
        { name: 'title', label: t('Nome', 'Name'), type: 'text', required: true },
        { name: 'hours', label: t('Horário', 'Hours'), type: 'text' },
        {
          name: 'enableLink',
          label: t('Botão ao lado do nome', 'Button beside the name'),
          type: 'checkbox',
        },
        link({
          appearances: false,
          overrides: {
            admin: {
              condition: (_: unknown, s: { enableLink?: boolean }) => Boolean(s?.enableLink),
            },
          },
        }),
        {
          name: 'lines',
          label: t('Telefones e acessos', 'Phones and links'),
          type: 'array',
          maxRows: 4,
          fields: [
            {
              name: 'value',
              label: t('Telefone ou nome', 'Phone or name'),
              type: 'text',
              required: true,
            },
            { name: 'detail', label: t('Detalhe (ex.: região)', 'Detail'), type: 'text' },
            ...optionalLink(t('Com botão', 'With button')),
          ],
        },
      ],
    },
  ],
}
