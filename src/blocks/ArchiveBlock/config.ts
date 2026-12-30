import type { Block } from 'payload'

import { link } from '../../fields/link'
import { sectionTheme } from '../../fields/sectionTheme'
import { t } from '../../utilities/labels'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

export const Archive: Block = {
  slug: 'archive',
  interfaceName: 'ArchiveBlock',
  fields: [
    sectionTheme(),
    {
      name: 'variant',
      label: 'Estilo',
      type: 'select',
      defaultValue: 'editorial',
      options: [
        { label: 'Carrossel (título à esquerda)', value: 'carousel' },
        { label: 'Editorial (título no topo, 3 cards com descrição)', value: 'editorial' },
      ],
    },
    {
      name: 'eyebrow',
      label: 'Texto acima do título',
      type: 'text',
    },
    {
      name: 'feedUrl',
      label: 'Feed do Medium',
      type: 'text',
      admin: {
        condition: (_, siblingData) => siblingData.variant === 'carousel',
        description:
          'Opcional. Ex.: https://medium.com/feed/@ubercontabrasil. Com o feed preenchido, os cards mostram os posts mais recentes do Medium (e abrem lá) em vez dos posts do CMS.',
      },
      validate: (value: unknown) => {
        if (!value) return true
        try {
          const url = new URL(String(value))
          return (
            (url.protocol === 'https:' &&
              (url.hostname === 'medium.com' || url.hostname.endsWith('.medium.com'))) ||
            'Use um endereço https do medium.com.'
          )
        } catch {
          return 'URL inválida.'
        }
      },
    },
    {
      name: 'introContent',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
          ]
        },
      }),
      label: 'Intro Content',
    },
    {
      name: 'populateBy',
      type: 'select',
      defaultValue: 'collection',
      options: [
        {
          label: 'Collection',
          value: 'collection',
        },
        {
          label: 'Individual Selection',
          value: 'selection',
        },
      ],
    },
    {
      name: 'relationTo',
      type: 'select',
      admin: {
        condition: (_, siblingData) => siblingData.populateBy === 'collection',
      },
      defaultValue: 'posts',
      label: 'Collections To Show',
      options: [
        {
          label: 'Posts',
          value: 'posts',
        },
      ],
    },
    {
      name: 'categories',
      type: 'relationship',
      admin: {
        condition: (_, siblingData) => siblingData.populateBy === 'collection',
      },
      hasMany: true,
      label: 'Categories To Show',
      relationTo: 'categories',
      // Posts whose category is one of these.
    },
    {
      name: 'limit',
      type: 'number',
      admin: {
        condition: (_, siblingData) => siblingData.populateBy === 'collection',
        step: 1,
      },
      defaultValue: 10,
      label: 'Limit',
    },
    {
      name: 'selectedDocs',
      type: 'relationship',
      admin: {
        condition: (_, siblingData) => siblingData.populateBy === 'selection',
      },
      hasMany: true,
      label: 'Selection',
      relationTo: ['posts'],
    },
    {
      name: 'readMoreLabel',
      type: 'text',
      label: 'Texto do link dos cartões',
      admin: {
        placeholder: 'Leia no Blog',
        description:
          'Aparece em cada cartão de post. Vazio: "Leia no Blog" (no estilo Editorial, "Saiba mais").',
      },
    },
    {
      name: 'postsBaseUrl',
      type: 'text',
      label: 'Endereço do blog atual',
      admin: {
        condition: (_, siblingData) => siblingData.variant === 'editorial',
        description:
          'Só enquanto o blog estiver no site atual. Ex.: https://www.digio.com.br/blog. Cada card abre <endereço>/<categoria>/<post>/. Vazio: abre no novo site.',
      },
      validate: (value: unknown) =>
        !value ||
        /^https:\/\/[^\s?#]+$/.test(String(value)) ||
        'Use um endereço https, sem parâmetros.',
    },
    { name: 'enableMoreLink', type: 'checkbox', label: 'Botão "Ir para o blog"' },
    link({
      appearances: false,
      overrides: {
        name: 'moreLink',
        admin: {
          condition: (_: unknown, siblingData: { enableMoreLink?: boolean }) =>
            Boolean(siblingData?.enableMoreLink),
        },
      },
    }),
  ],
  labels: {
    plural: t('Posts do blog', 'Blog posts'),
    singular: t('Posts do blog', 'Blog posts'),
  },
}
