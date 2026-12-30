import type { Block } from 'payload'

import { iconField, SHORTCUT_ICONS } from '../../fields/icon'
import { link } from '../../fields/link'
import { t } from '../../utilities/labels'

type Sibling = { enableSearch?: boolean; faqSearch?: boolean }

/** Shortcut bar over the bottom of the hero ("Do que você precisa?"): pills with icon and link. */
export const QuickLinks: Block = {
  slug: 'quickLinks',
  interfaceName: 'QuickLinksBlock',
  labels: {
    singular: t('Barra de atalhos', 'Shortcut bar'),
    plural: t('Barras de atalhos', 'Shortcut bars'),
  },
  fields: [
    { name: 'eyebrow', label: t('Texto acima do título', 'Text above the title'), type: 'text' },
    { name: 'heading', label: t('Título', 'Heading'), type: 'text', required: true },
    {
      name: 'items',
      label: t('Atalhos', 'Shortcuts'),
      type: 'array',
      minRows: 1,
      maxRows: 6,
      fields: [
        { name: 'label', label: t('Texto', 'Label'), type: 'text', required: true },
        iconField({
          options: SHORTCUT_ICONS.map(({ value, label }) => ({ value, label })),
        } as never),
        link({ appearances: false, disableLabel: true }),
      ],
    },
    { name: 'enableSearch', label: t('Botão de busca', 'Search button'), type: 'checkbox' },
    {
      name: 'faqSearch',
      label: t('Buscar na Central de Ajuda', 'Search the help center'),
      type: 'checkbox',
      admin: {
        description: t(
          'Sugere perguntas enquanto a pessoa digita; escolher uma abre a página da resposta.',
          'Suggests questions while typing; choosing one opens its answer page.',
        ),
        condition: (_: unknown, siblingData: Sibling) => Boolean(siblingData?.enableSearch),
      },
    },
    {
      name: 'helpBaseUrl',
      label: t('Endereço da central de ajuda atual', 'Current help center address'),
      type: 'text',
      admin: {
        description: t(
          'Só enquanto a central estiver no site atual. Ex.: https://www.digio.com.br/central-de-ajuda. A pergunta escolhida abre <endereço>/<tema>/<pergunta>. Vazio: abre no novo site.',
          'Only while the help center is on the current site. Empty: opens on the new site.',
        ),
        condition: (_: unknown, siblingData: Sibling) =>
          Boolean(siblingData?.enableSearch && siblingData.faqSearch),
      },
      validate: (value: unknown) =>
        !value ||
        /^https:\/\/[^\s?#]+$/.test(String(value)) ||
        'Use um endereço https, sem parâmetros.',
    },
    {
      name: 'searchPlaceholder',
      label: t('Texto de apoio da caixa de busca', 'Search box placeholder'),
      type: 'text',
      admin: {
        placeholder: 'O que você procura?',
        condition: (_: unknown, siblingData: Sibling) => Boolean(siblingData?.enableSearch),
      },
    },
    link({
      appearances: false,
      disableLabel: true,
      overrides: {
        name: 'searchLink',
        label: t('Destino da busca', 'Search destination'),
        admin: {
          condition: (_: unknown, siblingData: Sibling) =>
            Boolean(siblingData?.enableSearch && !siblingData.faqSearch),
        },
      },
    }),
  ],
}
