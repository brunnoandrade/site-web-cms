'use client'

import { X } from 'lucide-react'
import React, { useId, useRef, useState } from 'react'

import type { LoanSimulatorBlock } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { formatAmount, loanTerms, maxLoanAmount, parseCurrencyInput } from '@/lib/loanSimulator'
import { cn } from '@/utilities/ui'

/** What the editor fills in (fields of the `loanSimulator` block, src/blocks/LoanSimulator). */
export type LoanSimulatorData = Omit<LoanSimulatorBlock, 'id' | 'blockName' | 'blockType'>

type Props = LoanSimulatorData & {
  /** Where the card sits (absolute over a hero, in a column…): the card itself has no position. */
  className?: string
}

/**
 * Loan simulator card. With margin, rate and term filled in the CMS, the salary is editable and
 * the result follows it; without them it only shows the example values. The block that
 * uses it decides the position and the width through `className` (blocks/LoanSimulator).
 */
export const LoanSimulator: React.FC<Props> = ({ className, ...card }) => {
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const terms = loanTerms(card)
  const example = card.example?.replace(/^R\$\s*/, '') ?? ''
  const [salary, setSalary] = useState(() => parseCurrencyInput(example))

  const result = !terms
    ? card.resultValue
    : salary
      ? `R$ ${formatAmount(maxLoanAmount(salary, terms))}`
      : 'R$ 0,00'

  // Long amounts get smaller text, to fit the column beside the button.
  const length = result?.length ?? 0
  const resultSize =
    length <= 12
      ? 'text-[1.0625rem]'
      : length === 13
        ? 'text-base'
        : length === 14
          ? 'text-sm'
          : 'text-[0.8125rem]'

  const field =
    'mt-2 flex h-12 items-center gap-2 rounded-lg border border-white/80 px-4 text-sm font-semibold max-lg:h-14 max-lg:text-base digio:max-lg:h-11 digio:max-lg:rounded-[0.5rem]'
  const question = 'mt-4 block text-xs font-medium text-white/60 digio:max-lg:text-[0.625rem]'
  const prefix = <span className="font-semibold">R$</span>

  return (
    <div
      data-track-action="banner"
      data-track-label={card.title || undefined}
      className={cn(
        'rounded-3xl border border-white/20 bg-navy-950/45 p-5 text-white shadow-xl backdrop-blur-xl max-lg:p-6 digio:max-lg:rounded-2xl digio:max-lg:p-4',
        className,
      )}
    >
      {card.title && (
        <p className="whitespace-pre-line text-base font-semibold digio:max-lg:text-sm max-lg:whitespace-normal">
          {card.title}
        </p>
      )}
      {terms ? (
        <>
          <label className={question} htmlFor={id}>
            {card.question || 'Salário'}
          </label>
          <div className={`${field} focus-within:outline-2 focus-within:outline-offset-2`}>
            {prefix}
            <input
              autoComplete="off"
              // 16px on phones: smaller text makes iOS zoom in on focus.
              className="w-full min-w-0 bg-transparent text-white/70 outline-none placeholder:text-white/50 focus:text-white max-lg:text-base"
              id={id}
              inputMode="numeric"
              onChange={(event) => setSalary(parseCurrencyInput(event.target.value))}
              // Selects the whole amount, so typing replaces it. onClick as well: the mouse
              // release would otherwise drop the selection made on focus.
              onClick={(event) => event.currentTarget.select()}
              onFocus={(event) => event.currentTarget.select()}
              placeholder="0,00"
              ref={input}
              type="text"
              value={salary === null ? '' : formatAmount(salary)}
            />
            {salary !== null && (
              <button
                aria-label="Limpar salário"
                className="-mr-2 flex size-8 shrink-0 items-center justify-center rounded-full"
                onClick={() => {
                  setSalary(null)
                  input.current?.focus()
                }}
                type="button"
              >
                <X aria-hidden className="size-4" />
              </button>
            )}
          </div>
        </>
      ) : (
        <>
          {card.question && <p className={question}>{card.question}</p>}
          {example && (
            <div className={field}>
              {prefix}
              {example}
            </div>
          )}
        </>
      )}
      <div className="mt-4 flex items-end justify-between gap-2">
        {/* Takes the remaining width whatever the amount, so the button never moves. */}
        <div className="min-w-0 flex-1">
          {card.resultLabel && (
            <p className="text-xs text-white/60 digio:max-lg:text-[0.625rem]">{card.resultLabel}</p>
          )}
          {result && (
            <output
              aria-live="polite"
              className={`flex h-7 items-center whitespace-nowrap font-bold tabular-nums digio:max-lg:text-sm ${resultSize}`}
              htmlFor={terms ? id : undefined}
            >
              {result}
            </output>
          )}
        </div>
        {card.button?.label && (
          <CMSLink
            {...card.button}
            appearance="accent"
            className="shrink-0 rounded-full lg:px-4 digio:max-lg:h-11 digio:max-lg:text-xs"
            size="lg"
          />
        )}
      </div>
    </div>
  )
}
