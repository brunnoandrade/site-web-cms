'use client'

import { X } from 'lucide-react'
import React, { useId, useRef, useState } from 'react'

import type { Page } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { formatAmount, loanTerms, maxLoanAmount, parseCurrencyInput } from '@/lib/loanSimulator'

type Props = NonNullable<Page['hero']['simulator']>

/**
 * Loan card of the hero. With margin, rate and term filled in the CMS, the salary is editable and
 * the result follows it; without them it only shows the example values.
 */
export const SimulatorCard: React.FC<Props> = (card) => {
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
    'mt-2 flex h-12 items-center gap-2 rounded-lg border border-black/10 bg-white px-4 text-sm font-semibold max-lg:h-14 max-lg:text-base digio:max-lg:h-11 digio:max-lg:rounded-[0.5rem]'
  const question = 'mt-4 block text-xs font-medium digio:max-lg:text-[0.625rem]'
  const prefix = <span className="font-normal text-black/40">R$</span>

  return (
    <div
      data-track-action="banner"
      data-track-label={card.title || undefined}
      className="mt-8 rounded-3xl bg-lilac-50 p-5 text-navy-900 shadow-xl max-lg:p-6 lg:absolute lg:bottom-[var(--hero-card-bottom,8.6rem)] lg:right-8 lg:mt-0 lg:w-[16.9rem] digio:max-lg:relative digio:max-lg:rounded-2xl digio:max-lg:p-4 digio:max-lg:before:absolute digio:max-lg:before:-inset-x-4 digio:max-lg:before:-top-[1.0625rem] digio:max-lg:before:h-px digio:max-lg:before:bg-white/15"
    >
      {card.title && (
        <p className="whitespace-pre-line text-base font-semibold digio:max-lg:text-sm max-lg:[[data-photo-cover]_&]:whitespace-normal">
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
              className="w-full min-w-0 bg-transparent outline-none max-lg:text-base"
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
            <p className="text-xs digio:max-lg:text-[0.625rem]">{card.resultLabel}</p>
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
