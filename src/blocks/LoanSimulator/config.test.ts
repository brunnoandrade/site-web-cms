import { describe, expect, it } from 'vitest'

import { LoanSimulator } from './config'

/**
 * The field names are database columns (`pages_blocks_loan_simulator`): renaming one needs a
 * migration, so this list changes only together with one.
 */
describe('loanSimulator block', () => {
  it('keeps the names of the stored fields', () => {
    expect(LoanSimulator.slug).toBe('loanSimulator')
    expect(LoanSimulator.fields.map((field) => ('name' in field ? field.name : null))).toEqual([
      'title',
      'question',
      'example',
      'resultLabel',
      'resultValue',
      'marginPercent',
      'monthlyRatePercent',
      'termMonths',
      'button',
    ])
  })
})
