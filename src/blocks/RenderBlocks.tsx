import React, { Fragment } from 'react'

import { Section } from '@/components/Section'

import type { Page } from '@/payload-types'

import { BenefitsBlock } from '@/blocks/Benefits/Component'
import { IntroBlock } from '@/blocks/Intro/Component'
import { StepsPanelBlock } from '@/blocks/StepsPanel/Component'
import { PhotoBannerBlock } from '@/blocks/PhotoBanner/Component'
import { MediaTabsBlock } from '@/blocks/MediaTabs/Component'
import { SupportBlock } from '@/blocks/Support/Component'
import { CalloutBlock } from '@/blocks/Callout/Component'
import { CardsBlock } from '@/blocks/Cards/Component'
import { FaqBlock } from '@/blocks/Faq/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import { ImageContentBlock } from '@/blocks/ImageContent/Component'
import { PartnerBlock } from '@/blocks/Partner/Component'
import { StoryBlock } from '@/blocks/Story/Component'
import { TimelineBlock } from '@/blocks/Timeline/Component'
import { ContactsBlock } from '@/blocks/Contacts/Component'
import { DocumentsBlock } from '@/blocks/Documents/Component'
import { StepsBlock } from '@/blocks/Steps/Component'
import { QuickLinksBlock } from '@/blocks/QuickLinks/Component'
import { LoanSimulatorBlock } from '@/blocks/LoanSimulator/Component'
import { CarouselBlock } from '@/blocks/Carousel/Component'
import { ShowcaseBlock } from '@/blocks/Showcase/Component'
import { AppPromoBlock } from '@/blocks/AppPromo/Component'
import { SpotlightBlock } from '@/blocks/Spotlight/Component'
import { VideoStepsBlock } from '@/blocks/VideoSteps/Component'
import { FaqTabsBlock } from '@/blocks/FaqTabs/Component'
import { FinalCtaBlock } from '@/blocks/FinalCta/Component'
import { TestimonialsBlock } from '@/blocks/Testimonials/Component'

const blockComponents = {
  cards: CardsBlock,
  faq: FaqBlock,
  mediaBlock: MediaBlock,
  steps: StepsBlock,
  imageContent: ImageContentBlock,
  partner: PartnerBlock,
  story: StoryBlock,
  timeline: TimelineBlock,
  contacts: ContactsBlock,
  documents: DocumentsBlock,
  testimonials: TestimonialsBlock,
  quickLinks: QuickLinksBlock,
  loanSimulator: LoanSimulatorBlock,
  showcase: ShowcaseBlock,
  carousel: CarouselBlock,
  appPromo: AppPromoBlock,
  spotlight: SpotlightBlock,
  videoSteps: VideoStepsBlock,
  faqTabs: FaqTabsBlock,
  finalCta: FinalCtaBlock,
  benefits: BenefitsBlock,
  intro: IntroBlock,
  stepsPanel: StepsPanelBlock,
  photoBanner: PhotoBannerBlock,
  mediaTabs: MediaTabsBlock,
  support: SupportBlock,
  callout: CalloutBlock,
}

/** Blocks that render their own full-width section (or none), so they get no default one. */
const ownSection = new Set([
  'quickLinks',
  'loanSimulator',
  'showcase',
  'carousel',
  'appPromo',
  'spotlight',
  'videoSteps',
  'faqTabs',
  'finalCta',
  'benefits',
  'intro',
  'stepsPanel',
  'photoBanner',
  'mediaTabs',
  'support',
  'callout',
  'partner',
  'story',
  'timeline',
  'contacts',
  'documents',
])

/** Image band with a mobile version (Uber Conta divider): 3rem above and below, not the 6rem section. */
const isBand = (block: { blockType: string; mediaMobile?: unknown }) =>
  block.blockType === 'mediaBlock' && Boolean(block.mediaMobile)

export const RenderBlocks: React.FC<{
  blocks: Page['layout'][0][]
  /** Tenant slug: blocks that query the CMS (e.g. archive) are scoped to it. */
  tenant: string
  /**
   * The archive block fetches its posts, which only a server component can do. The public page
   * passes the server one; the live preview (client) passes a view fed with prefetched posts.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- server and preview views take different props
  archive: React.ComponentType<any>
  /** Colours taken from the hero image, for the shadow under the quick-links panel. */
  glow?: { from: string; to: string }
  /** Page hero: the loan simulator repeats its legal note below the card on phones. */
  hero?: Page['hero']
}> = (props) => {
  const { blocks, tenant, archive, glow, hero } = props
  const components = { ...blockComponents, archive }

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockType } = block

          if (blockType && blockType in components) {
            const Block = components[blockType]

            if (Block) {
              const rendered = (
                <Block
                  {...block}
                  disableInnerContainer
                  tenant={tenant}
                  glow={glow}
                  {...(blockType === 'loanSimulator' && { hero })}
                />
              )
              const anchor = 'anchor' in block && block.anchor ? block.anchor : undefined
              // Blocks with a "theme" field render their own full-width Section; the others get
              // the default (white) section around them.
              const content =
                'theme' in block || ownSection.has(blockType) || isBand(block as never) ? (
                  rendered
                ) : (
                  <Section>{rendered}</Section>
                )
              // The anchor id goes on a plain wrapper, so a `#id` link lands on the section.
              return anchor ? (
                <div data-anchor id={anchor} key={index}>
                  {content}
                </div>
              ) : (
                <Fragment key={index}>{content}</Fragment>
              )
            }
          }
          return null
        })}
      </Fragment>
    )
  }

  return null
}
