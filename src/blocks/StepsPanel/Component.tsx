import React from 'react'

import type { StepsPanelBlock as Props } from '@/payload-types'

import { CtaButton } from '@/components/CtaButton'
import { SectionIntro } from '@/components/SectionIntro'

import { StepsPanelList } from './List'

export const StepsPanelBlock: React.FC<Props> = ({
  eyebrow,
  heading,
  intro,
  steps,
  enableLink,
  link,
}) => {
  if (!steps?.length) return null

  return (
    <section className="bg-lilac-50 py-12 text-navy-900 lg:py-20">
      <div className="container">
        {(eyebrow || heading || intro) && (
          <div className="mb-8 max-w-[19rem] lg:mx-auto lg:mb-10 lg:max-w-[40rem] lg:text-center">
            {heading && <SectionIntro eyebrow={eyebrow} heading={heading} size="md" />}
            {intro && <p className="m-0 mt-6 text-sm text-navy-900/75 lg:text-base">{intro}</p>}
          </div>
        )}
        <StepsPanelList
          button={enableLink && link ? <CtaButton className="max-lg:w-full" link={link} /> : null}
          steps={steps}
        />
      </div>
    </section>
  )
}
