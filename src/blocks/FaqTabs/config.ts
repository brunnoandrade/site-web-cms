import type { Block } from 'payload'

import { link } from '../../fields/link'
import { t } from '../../utilities/labels'

/** FAQ in a white rounded card with tabs (e.g. "Ainda não sou cliente" / "Já sou cliente"). */
export const FaqTabs: Block = {
  slug: 'faqTabs',
  interfaceName: 'FaqTabsBlock',
  labels: {
    singular: t('Perguntas em abas', 'FAQ (tabs)'),
    plural: t('Perguntas em abas', 'FAQ (tabs)'),
  },
  fields: [
    {
      name: 'heading',
      label: t('Título', 'Heading'),
      type: 'text',
      defaultValue: 'Perguntas Frequentes',
    },
    {
      name: 'groups',
      label: t('Abas', 'Tabs'),
      type: 'array',
      minRows: 1,
      maxRows: 4,
      fields: [
        { name: 'label', label: t('Nome da aba', 'Tab name'), type: 'text', required: true },
        {
          name: 'faqs',
          label: t('Perguntas', 'Questions'),
          type: 'relationship',
          relationTo: 'faqs',
          hasMany: true,
          required: true,
        },
      ],
    },
    {
      name: 'appearance',
      label: t('Estilo das abas', 'Tab style'),
      type: 'select',
      defaultValue: 'pills',
      required: true,
      options: [
        { label: t('Pílulas, coluna central', 'Pills, centered column'), value: 'pills' },
        { label: t('Fichário, largura toda', 'Folder tabs, full width'), value: 'folder' },
      ],
    },
    {
      name: 'expandAll',
      label: t('Começar com todas as respostas abertas', 'Start with every answer open'),
      type: 'checkbox',
    },
    {
      name: 'enableMoreLink',
      label: t('Botão "Outras dúvidas"', '"More questions" button'),
      type: 'checkbox',
    },
    link({
      appearances: false,
      overrides: {
        name: 'moreLink',
        admin: {
          condition: (_: unknown, s: { enableMoreLink?: boolean }) => Boolean(s?.enableMoreLink),
        },
      },
    }),
  ],
}
