import React from 'react'

import type { IntroBlock as Props } from '@/payload-types'

import { CtaButton } from '@/components/CtaButton'
import { Paragraphs } from '@/components/Lines'
import { Media } from '@/components/Media'
import { SectionIntro } from '@/components/SectionIntro'

export const IntroBlock: React.FC<Props> = ({
  eyebrow,
  heading,
  summary,
  text,
  enableLink,
  link,
  image,
}) => (
  <div className="bg-lilac-50">
    <section className="rounded-[1.25rem] bg-white py-12 text-navy-900 lg:rounded-[2rem] lg:py-20">
      <div className="container">
        {/* On phones the picture comes between the summary and the text. */}
        <div className="grid items-center gap-6 lg:grid-cols-[464fr_556fr] lg:gap-x-[6.75rem]">
          <div>
            <SectionIntro
              className="max-lg:[&_h2]:text-[1.625rem] max-lg:[&_h2]:leading-[1.2]"
              eyebrow={eyebrow}
              heading={heading}
            />
            {summary && (
              <p className="m-0 mt-4 text-sm font-semibold leading-5 lg:mt-6 lg:text-base lg:leading-6">
                {summary}
              </p>
            )}
          </div>
          <div className="max-lg:order-last">
            <Paragraphs
              className="m-0 mb-4 text-sm leading-5 text-navy-900/75 last:mb-0 lg:text-base lg:leading-6"
              text={text}
            />
            {enableLink && link && <CtaButton className="mt-6 max-md:w-full lg:mt-8" link={link} />}
          </div>
          {image && typeof image === 'object' && (
            <div className="relative aspect-[343/303] overflow-hidden rounded-[1.25rem] md:aspect-[1128/361] lg:col-span-2 lg:mt-14">
              <Media
                fill
                imgClassName="object-cover"
                resource={image}
                size="(min-width: 1280px) 1128px, 100vw"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  </div>
)
