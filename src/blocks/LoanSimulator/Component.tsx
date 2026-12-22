import React from 'react'

import type { LoanSimulatorBlock as LoanSimulatorBlockProps } from '@/payload-types'

import { LoanSimulator } from '@/components/LoanSimulator'

/**
 * Loan simulator, placed right after a Digio hero. Desktop: a zero-height strip at the hero's
 * bottom edge, so the card floats over the bottom right of the photo without pushing the next
 * section (the same idea as the shortcut bar). Phones: a navy strip under the hero, with a thin
 * line above the card.
 */
export const LoanSimulatorBlock: React.FC<LoanSimulatorBlockProps> = (props) => (
  <section
    data-loan-simulator
    className="relative z-10 bg-navy-950 text-white max-lg:pb-6 lg:h-0 lg:bg-transparent"
  >
    {/* Phones: the thin line that separates the hero from the card. */}
    <div aria-hidden className="h-px bg-white/15 lg:hidden" />
    {/* The hero's own container, so the card keeps the same distance from its right edge. */}
    <div className="container relative max-lg:pt-4">
      <LoanSimulator {...props} className="lg:absolute lg:bottom-20 lg:right-8 lg:w-[16.9rem]" />
    </div>
  </section>
)
