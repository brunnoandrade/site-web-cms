import type { Field } from 'payload'

import { t } from '../utilities/labels'
import { link } from './link'

/** "With button" checkbox and the link it reveals (`enableLink` + `link`). */
export const optionalLink = (label = t('Com botão', 'With button')): Field[] => [
  { name: 'enableLink', label, type: 'checkbox' },
  link({
    appearances: false,
    overrides: {
      admin: {
        description: t(
          'Link para o WhatsApp (wa.me ou whatsapp.com) ganha o ícone do WhatsApp.',
          'A WhatsApp link (wa.me or whatsapp.com) gets the WhatsApp icon.',
        ),
        condition: (_: unknown, siblingData: { enableLink?: boolean }) =>
          Boolean(siblingData?.enableLink),
      },
    },
  }),
]
