import React from 'react'

import type { LoanSimulatorBlock as LoanSimulatorBlockProps } from '@/payload-types'

import { LoanSimulator } from '@/components/LoanSimulator'
import { HeroNote } from '@/heros/HeroNote'
import type { Page } from '@/payload-types'

/**
 * Loan simulator, placed right after a Digio hero. Desktop: a zero-height strip at the hero's
 * bottom edge, so the card floats over the bottom right of the photo without pushing the next
 * section (the same idea as the shortcut bar). Phones: a navy strip under the hero, with a thin
 * line above the card and the hero's legal note below it.
 */
export const LoanSimulatorBlock: React.FC<LoanSimulatorBlockProps & { hero?: Page['hero'] }> = ({
  hero,
  ...props
}) => (
  <section
    data-loan-simulator
    className="relative z-10 text-white max-lg:bg-navy-900 max-lg:pb-6 lg:h-0 lg:bg-transparent"
  >
    {/* Phones: the thin line that separates the hero from the card. */}
    <div aria-hidden className="h-px bg-white/15 lg:hidden" />
    {/* The hero's own container, so the card keeps the same distance from its right edge. */}
    <div className="container relative max-lg:pt-4">
      <LoanSimulator
        {...props}
        className="max-lg:bg-white/10 lg:absolute lg:bottom-20 lg:right-8 lg:w-[23rem]"
      />
      {hero?.disclaimer && (
        <div data-hero-note-below className="lg:hidden">
          <HeroNote
            className="m-0 mt-5"
            disclaimer={hero.disclaimer}
            disclaimerLink={hero.disclaimerLink}
          />
        </div>
      )}
    </div>
  </section>
)
