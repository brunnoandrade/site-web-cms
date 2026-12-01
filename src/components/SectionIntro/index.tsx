import React from 'react'

import { Lines } from '@/components/Lines'
import { cn } from '@/utilities/ui'

/**
 * Red label and title of the Digio product sections. `size`: "lg" is the section title of the
 * design system (48px on desktop); "md" the smaller one (40px). `**text**` is bold.
 */
export const SectionIntro: React.FC<{
  eyebrow?: string | null
  heading?: string | null
  size?: 'md' | 'lg'
  className?: string
}> = ({ eyebrow, heading, size = 'lg', className }) => (
  <div className={className}>
    {eyebrow && (
      <p className="m-0 mb-2 text-sm font-semibold text-[var(--button-accent-bg,#cc0b2f)] lg:text-base">
        {eyebrow}
      </p>
    )}
    {heading && (
      <h2
        className={cn(
          'm-0 font-medium tracking-[-0.03em]',
          size === 'lg'
            ? 'text-[1.75rem] leading-[1.2] lg:text-[3rem] lg:leading-[3.5rem]'
            : 'text-[1.625rem] leading-[1.2] lg:text-[2.5rem] lg:leading-[3rem]',
        )}
      >
        <Lines breakClassName="max-lg:hidden" highlightClassName="font-bold" text={heading} />
      </h2>
    )}
  </div>
)
