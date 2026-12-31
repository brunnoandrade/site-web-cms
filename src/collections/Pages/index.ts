import { t } from '../../utilities/labels'
import { withAnchor } from '../../fields/anchor'
import { slug } from '../../fields/slug'
import type { CollectionConfig } from 'payload'
import { blocks } from 'payload/shared'

import { publishedOrTenantMember, tenantRoles, tenantRolesForVersions } from '../../access/roles'
import { Benefits } from '../../blocks/Benefits/config'
import { Intro } from '../../blocks/Intro/config'
import { StepsPanel } from '../../blocks/StepsPanel/config'
import { PhotoBanner } from '../../blocks/PhotoBanner/config'
import { MediaTabs } from '../../blocks/MediaTabs/config'
import { Support } from '../../blocks/Support/config'
import { Callout } from '../../blocks/Callout/config'
import { Archive } from '../../blocks/ArchiveBlock/config'
import { MediaBlock } from '../../blocks/MediaBlock/config'
import { Cards } from '../../blocks/Cards/config'
import { Faq } from '../../blocks/Faq/config'
import { ImageContent } from '../../blocks/ImageContent/config'
import { Partner } from '../../blocks/Partner/config'
import { Story } from '../../blocks/Story/config'
import { Timeline } from '../../blocks/Timeline/config'
import { Contacts } from '../../blocks/Contacts/config'
import { Documents } from '../../blocks/Documents/config'
import { Steps } from '../../blocks/Steps/config'
import { LoanSimulator } from '../../blocks/LoanSimulator/config'
import { QuickLinks } from '../../blocks/QuickLinks/config'
import { Carousel } from '../../blocks/Carousel/config'
import { AppPromo } from '../../blocks/AppPromo/config'
import { Spotlight } from '../../blocks/Spotlight/config'
import { VideoSteps } from '../../blocks/VideoSteps/config'
import { FaqTabs } from '../../blocks/FaqTabs/config'
import { FinalCta } from '../../blocks/FinalCta/config'
import { filterBlocksByTheme } from '../../blocks/themeBlocks'
import { Showcase } from '../../blocks/Showcase/config'
import { Testimonials } from '../../blocks/Testimonials/config'
import { hero } from '@/heros/config'
import { withStylePictures, withThumbnail } from '../../lib/designSystem/blockThumbnails'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { rememberLive } from '../../utilities/liveDocument'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { clearHeroWithoutHero } from './hooks/clearHeroWithoutHero'
import { revalidateDelete, revalidatePage } from './hooks/revalidatePage'

import { seoTab } from '@/fields/seo'
import { whatsappTab } from '../../fields/whatsapp'

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  labels: { singular: t('Página', 'Page'), plural: t('Páginas', 'Pages') },
  access: {
    create: tenantRoles(['admin', 'editor']),
    delete: tenantRoles(['admin', 'editor']),
    read: publishedOrTenantMember,
    readVersions: tenantRolesForVersions(['admin', 'editor', 'seo', 'ga']),
    // The SEO role edits the SEO tab of existing documents (see access/seoRole.ts).
    update: tenantRoles(['admin', 'editor', 'seo']),
  },
  // Slugs are unique per tenant, not across the whole platform.
  indexes: [{ fields: ['tenant', 'slug'], unique: true }],
  // This config controls what's populated by default when a page is referenced
  // https://payloadcms.com/docs/queries/select#defaultpopulate-collection-config-property
  // Type safe if the collection slug generic is passed to `CollectionConfig` - `CollectionConfig<'pages'>
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    components: {
      edit: {
        beforeDocumentControls: ['@/components/LivePreviewRevertSync#LivePreviewRevertSync'],
      },
    },
    defaultColumns: ['title', 'slug', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          collection: 'pages',
          tenant: data?.tenant,
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        collection: 'pages',
        tenant: data?.tenant,
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'template',
      type: 'select',
      defaultValue: 'default',
      label: t('Template da página', 'Page template'),
      admin: {
        position: 'sidebar',
        description: t(
          'Define a estrutura da página: com ou sem hero, com ou sem menu e rodapé.',
          'Defines the page structure: with or without hero, with or without header and footer.',
        ),
      },
      options: [
        {
          label: t('Padrão (menu, hero e rodapé)', 'Default (header, hero and footer)'),
          value: 'default',
        },
        { label: t('Sem hero (menu e rodapé)', 'No hero (header and footer)'), value: 'noHero' },
        {
          label: t('Landing (sem menu e rodapé)', 'Landing (no header or footer)'),
          value: 'landing',
        },
      ],
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [hero],
          label: 'Hero',
          // A page without hero has nothing to configure here.
          admin: { condition: (data) => data?.template !== 'noHero' },
        },
        {
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              // The order of the "add block" drawer: the blocks of each theme in the order of the Design
              // System catalog (first use on the published pages, the home first).
              blocks: [
                QuickLinks,
                LoanSimulator,
                Showcase,
                VideoSteps,
                Carousel,
                AppPromo,
                Spotlight,
                Benefits,
                Intro,
                StepsPanel,
                PhotoBanner,
                MediaTabs,
                Support,
                Callout,
                Cards,
                Testimonials,
                Archive,
                FaqTabs,
                FinalCta,
                MediaBlock,
                Faq,
                Steps,
                ImageContent,
                Contacts,
                Documents,
                Partner,
                Story,
                Timeline,
              ].map((block) => withThumbnail(withStylePictures(withAnchor(block)))),
              required: true,
              // Only the blocks of the theme of the page's property.
              filterOptions: filterBlocksByTheme,
              // May be empty: the Uber Conta blog page only carries the hero of the listing. The
              // default validation still runs, so `filterOptions` is enforced on save.
              validate: (value, options) => blocks(value, { ...options, required: false }),
              admin: {
                initCollapsed: true,
              },
            },
          ],
          label: 'Content',
        },
        whatsappTab,
        seoTab,
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        // Only posts use it (order, "published on", SEO); pages keep it as a record.
        hidden: true,
        position: 'sidebar',
      },
    },
    slug({ disableUnique: true }),
  ],
  hooks: {
    afterChange: [revalidatePage],
    beforeChange: [rememberLive, clearHeroWithoutHero, populatePublishedAt],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100, // We set this interval for optimal live preview
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
