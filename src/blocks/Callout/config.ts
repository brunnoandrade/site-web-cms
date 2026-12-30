import type { Block } from 'payload'

import { iconField } from '../../fields/icon'
import { optionalLink } from '../../fields/optionalLink'
import { t } from '../../utilities/labels'

/** Bordered strip with an icon, a question and a link ("Trabalha no RH? Clique aqui"). */
export const Callout: Block = {
  slug: 'callout',
  interfaceName: 'CalloutBlock',
  labels: {
    singular: t('Aviso com link', 'Callout with link'),
    plural: t('Avisos com link', 'Callouts with link'),
  },
  fields: [
    iconField({ name: 'icon', label: t('Ícone', 'Icon'), defaultValue: 'headset' } as never),
    { name: 'eyebrow', label: t('Texto acima do título', 'Text above the title'), type: 'text' },
    { name: 'heading', label: t('Título', 'Heading'), type: 'text', required: true },
    ...optionalLink(t('Com link', 'With link')),
    {
      name: 'text',
      label: t('Texto depois do link', 'Text after the link'),
      type: 'text',
    },
  ],
}
