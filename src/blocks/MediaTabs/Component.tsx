import React from 'react'

import type { MediaTabsBlock as Props } from '@/payload-types'

import { CtaButton } from '@/components/CtaButton'
import { Paragraphs } from '@/components/Lines'
import { Media } from '@/components/Media'
import { SectionIntro } from '@/components/SectionIntro'

import { MediaTabsClient } from './Client'

export const MediaTabsBlock: React.FC<Props> = ({ imageSide, items }) => {
  if (!items?.length) return null

  return (
    <section className="overflow-x-clip bg-lilac-50 py-10 text-navy-900 lg:py-20">
      <div className="container">
        <MediaTabsClient
          imageRight={imageSide === 'right'}
          tabs={items.map((item, i) => {
            const image = item.image && typeof item.image === 'object' ? item.image : null
            const picture = (size: string) =>
              image && <Media fill imgClassName="object-cover" resource={image} size={size} />

            return {
              id: item.id ?? String(i),
              label: item.tabLabel || `Opção ${i + 1}`,
              image: picture('(min-width: 1024px) 556px, 1px'),
              content: (
                <>
                  <SectionIntro eyebrow={item.eyebrow} heading={item.heading} size="md" />
                  {/* Phones show the picture between the title and the text. */}
                  {image && (
                    <div className="relative mt-4 aspect-[343/303] overflow-hidden rounded-[1.25rem] bg-lilac-100 md:max-w-[34rem] lg:hidden">
                      {picture('(min-width: 1024px) 1px, 100vw')}
                    </div>
                  )}
                  <Paragraphs
                    className="m-0 mt-6 text-sm leading-6 text-navy-900/75 lg:text-base"
                    text={item.text}
                  />
                  {item.note && <p className="m-0 mt-6 text-xs text-navy-900/60">{item.note}</p>}
                  {item.enableLink && item.link && (
                    <CtaButton className="mt-6 max-md:w-full lg:mt-8" link={item.link} />
                  )}
                </>
              ),
            }
          })}
        />
      </div>
    </section>
  )
}
