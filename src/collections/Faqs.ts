import {
  FixedToolbarFeature,
  lexicalEditor,
  OrderedListFeature,
  UnorderedListFeature,
  UploadFeature,
} from '@payloadcms/richtext-lexical'
import type { CollectionConfig } from 'payload'
import { slug } from '../fields/slug'

import { anyone, tenantRoles } from '../access/roles'
import { revalidateTenantContent } from '../hooks/revalidateTenantContent'
import { t } from '../utilities/labels'

const revalidate = revalidateTenantContent(['faqs', 'help'])

/** Questions and answers, reused by the FAQ block and the help center topics. */
export const Faqs: CollectionConfig = {
  slug: 'faqs',
  labels: { singular: t('Pergunta frequente', 'FAQ'), plural: t('Perguntas frequentes', 'FAQs') },
  access: {
    create: tenantRoles(['admin', 'editor']),
    delete: tenantRoles(['admin', 'editor']),
    read: anyone,
    update: tenantRoles(['admin', 'editor']),
  },
  admin: {
    group: t('Central de ajuda', 'Help center'),
    useAsTitle: 'question',
    defaultColumns: ['question', 'updatedAt'],
  },
  fields: [
    { name: 'question', label: t('Pergunta', 'Question'), type: 'text', required: true },
    // URL in the help center: /central-de-ajuda/<topico>/<slug>/ (see help-topics). Optional in
    // the database: FAQs used only in page blocks do not need one.
    slug({ useAsSlug: 'question', disableUnique: true, required: false }),
    {
      name: 'answer',
      label: t('Resposta', 'Answer'),
      type: 'richText',
      required: true,
      // Answers have numbered steps, bullet lists and screenshots.
      editor: lexicalEditor({
        features: ({ rootFeatures }) => [
          ...rootFeatures,
          OrderedListFeature(),
          UnorderedListFeature(),
          UploadFeature({ enabledCollections: ['media'] }),
          FixedToolbarFeature(),
        ],
      }),
    },
    {
      // Overrides of what the page would show in search results; empty uses the question/category.
      name: 'seo',
      label: t('SEO', 'SEO'),
      type: 'group',
      fields: [
        { name: 'title', label: t('Título (SEO)', 'Title (SEO)'), type: 'text' },
        { name: 'description', label: t('Descrição (SEO)', 'Description (SEO)'), type: 'textarea' },
      ],
    },
    {
      name: 'category',
      label: t('Categoria da ajuda', 'Help category'),
      type: 'relationship',
      relationTo: 'help-categories',
      admin: {
        position: 'sidebar',
        // Shown only for properties with the flat help center.
        components: { Field: '@/components/admin/HelpCategoryField#HelpCategoryField' },
      },
    },
  ],
  hooks: { afterChange: [revalidate.afterChange], afterDelete: [revalidate.afterDelete] },
}
