import React from 'react'

import type { CalloutBlock as Props } from '@/payload-types'

import { Icon } from '@/components/Icon'
import { CMSLink } from '@/components/Link'

export const CalloutBlock: React.FC<Props> = ({
  icon,
  eyebrow,
  heading,
  enableLink,
  link,
  text,
}) => (
  <section className="bg-lilac-50 pb-12 text-navy-900 lg:pb-16">
    <div className="container">
      <div className="flex flex-col items-start gap-5 rounded-2xl border border-navy-900/15 bg-white p-6 lg:flex-row lg:items-center lg:gap-6 lg:px-[3.25rem] lg:py-7">
        <span className="grid size-[4.25rem] shrink-0 place-items-center rounded-full bg-brand-blue/15">
          <Icon className="size-10" name={icon || 'headset'} />
        </span>
        <div className="min-w-0 flex-1">
          {eyebrow && (
            <p className="m-0 text-base font-semibold text-[var(--button-accent-bg,#cc0b2f)]">
              {eyebrow}
            </p>
          )}
          <h2 className="m-0 text-lg font-medium leading-7 lg:text-xl">{heading}</h2>
        </div>
        {((enableLink && link) || text) && (
          <p className="m-0 text-sm font-medium leading-6 text-navy-900/70 lg:max-w-[14rem]">
            {enableLink && link && (
              <CMSLink
                {...link}
                appearance="inline"
                className="text-base font-bold text-brand-blue underline underline-offset-2"
              />
            )}{' '}
            {text}
          </p>
        )}
      </div>
    </div>
  </section>
)
