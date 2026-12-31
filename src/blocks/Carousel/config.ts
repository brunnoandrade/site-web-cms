import type { Block } from 'payload'

import { iconField } from '../../fields/icon'
import { link } from '../../fields/link'
import { t } from '../../utilities/labels'

/** Sideways carousel of tall image cards ("Mais soluções pra você"). */
export const Carousel: Block = {
  slug: 'carousel',
  interfaceName: 'CarouselBlock',
  labels: {
    singular: t('Carrossel de cards', 'Card carousel'),
    plural: t('Carrosséis de cards', 'Card carousels'),
  },
  fields: [
    {
      name: 'heading',
      label: t('Título da seção', 'Section heading'),
      type: 'text',
      admin: { description: t('**texto** fica em negrito.', '**text** is shown in bold.') },
    },
    {
      name: 'showDescription',
      label: t('Descrição sempre visível e título grande', 'Always show description, large title'),
      type: 'checkbox',
    },
    {
      type: 'collapsible',
      label: t('Acessibilidade (leitores de tela)', 'Accessibility (screen readers)'),
      admin: { initCollapsed: true },
      fields: [
        {
          name: 'ariaLabel',
          label: t('Nome do carrossel', 'Carousel name'),
          type: 'text',
          defaultValue: 'Soluções',
        },
        {
          name: 'prevLabel',
          label: t('Botão "anterior"', '"Previous" button'),
          type: 'text',
          defaultValue: 'Anterior',
        },
        {
          name: 'nextLabel',
          label: t('Botão "próximo"', '"Next" button'),
          type: 'text',
          defaultValue: 'Próximo',
        },
      ],
    },
    {
      name: 'items',
      label: t('Cards', 'Cards'),
      type: 'array',
      minRows: 1,
      maxRows: 12,
      fields: [
        { name: 'title', label: t('Título', 'Title'), type: 'text', required: true },
        {
          name: 'subtitle',
          label: t('Subtítulo (sempre visível)', 'Subtitle (always visible)'),
          type: 'textarea',
          admin: {
            rows: 2,
            description: t(
              'Opcional. Com subtítulo, a descrição do card fica escondida e sobe ao passar o mouse.',
              'Optional. With a subtitle, the card description stays hidden and slides up on hover.',
            ),
          },
        },
        {
          name: 'description',
          label: t('Descrição (aparece ao passar o mouse)', 'Description (shown on hover)'),
          type: 'textarea',
          admin: {
            rows: 2,
            description: t(
              'Opcional. No computador abre embaixo do título ao passar o mouse; no celular fica sempre visível.',
              'Optional. On desktop it opens under the title on hover; on phones it is always visible.',
            ),
          },
        },
        {
          name: 'image',
          label: t('Imagem de fundo', 'Background image'),
          type: 'upload',
          relationTo: 'media',
        },
        iconField({ label: t('Ícone (quadrado no topo)', 'Icon (square on top)') }),
        {
          name: 'tone',
          label: t('Cor do texto', 'Text color'),
          type: 'select',
          defaultValue: 'onDark',
          options: [
            { label: t('Branco (imagem escura)', 'White (dark image)'), value: 'onDark' },
            { label: t('Azul-marinho (imagem clara)', 'Navy (light image)'), value: 'onLight' },
          ],
        },
        {
          name: 'buttonLabel',
          label: t('Texto do botão', 'Button text'),
          type: 'text',
          defaultValue: 'Conhecer',
        },
        link({ appearances: false, disableLabel: true }),
      ],
    },
  ],
}
