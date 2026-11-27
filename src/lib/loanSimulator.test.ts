import { describe, expect, it } from 'vitest'

import { formatAmount, loanTerms, maxLoanAmount, parseCurrencyInput } from './loanSimulator'

const terms = { marginPercent: 35, monthlyRatePercent: 2.4, termMonths: 48 }

describe('loanTerms', () => {
  it('requires margin, rate and term', () => {
    expect(loanTerms(terms)).toEqual(terms)
    expect(loanTerms({ ...terms, marginPercent: null })).toBeNull()
    expect(loanTerms({ ...terms, monthlyRatePercent: null })).toBeNull()
    expect(loanTerms({ ...terms, termMonths: 0 })).toBeNull()
    expect(loanTerms({ ...terms, termMonths: 1.5 })).toBeNull()
    expect(loanTerms({ ...terms, marginPercent: 101 })).toBeNull()
  })

  it('accepts a zero rate', () => {
    expect(loanTerms({ ...terms, monthlyRatePercent: 0 })).not.toBeNull()
  })
})

describe('maxLoanAmount', () => {
  it('is the present value of the largest installment', () => {
    expect(maxLoanAmount(1500, terms)).toBe(14_867.7)
  })

  it('multiplies installment and term without interest', () => {
    expect(maxLoanAmount(1000, { ...terms, monthlyRatePercent: 0 })).toBe(16_800)
  })

  it('is zero without a salary', () => {
    expect(maxLoanAmount(0, terms)).toBe(0)
  })
})

describe('currency input', () => {
  it('reads digits as cents', () => {
    expect(parseCurrencyInput('1.500,00')).toBe(1500)
    expect(parseCurrencyInput('R$ 0,05')).toBe(0.05)
  })

  it('is empty without a significant digit', () => {
    expect(parseCurrencyInput('')).toBeNull()
    expect(parseCurrencyInput('0,00')).toBeNull()
    expect(parseCurrencyInput('abc')).toBeNull()
  })

  it('limits the size', () => {
    expect(parseCurrencyInput('123456789012')).toBe(1_234_567.89)
  })

  it('formats in pt-BR', () => {
    expect(formatAmount(1500)).toBe('1.500,00')
  })
})
