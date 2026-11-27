/** Estimate of the loan card of the Digio hero. Runs in the browser; nothing is sent or stored. */

export type LoanTerms = {
  /** Share of the salary the installment may take, in percent (e.g. 35). */
  marginPercent: number
  /** Monthly interest rate, in percent (e.g. 2.4). */
  monthlyRatePercent: number
  /** Number of monthly installments. */
  termMonths: number
}

/** The terms as stored in the CMS, or null when any is missing or invalid (the card stays static). */
export const loanTerms = (source: {
  marginPercent?: number | null
  monthlyRatePercent?: number | null
  termMonths?: number | null
}): LoanTerms | null => {
  const { marginPercent, monthlyRatePercent, termMonths } = source
  if (!marginPercent || marginPercent < 0 || marginPercent > 100) return null
  if (monthlyRatePercent == null || monthlyRatePercent < 0) return null
  if (!termMonths || termMonths < 0 || !Number.isInteger(termMonths)) return null
  return { marginPercent, monthlyRatePercent, termMonths }
}

/**
 * Present value of the largest installment the salary allows (fixed installments, "Tabela Price").
 * Does not include IOF, fees or insurance.
 */
export const maxLoanAmount = (salary: number, terms: LoanTerms): number => {
  if (!(salary > 0)) return 0
  const installment = salary * (terms.marginPercent / 100)
  const rate = terms.monthlyRatePercent / 100
  const factor = rate === 0 ? terms.termMonths : (1 - (1 + rate) ** -terms.termMonths) / rate
  // Rounded down to the cent: the card says "up to".
  return Math.floor(installment * factor * 100) / 100
}

/** Longest amount accepted by the field: R$ 9.999.999,99. */
const MAX_DIGITS = 9

/** Reads what was typed as cents, as banking apps do: "150000" is 1500. */
export const parseCurrencyInput = (text: string): number | null => {
  const digits = text.replace(/\D/g, '').replace(/^0+/, '').slice(0, MAX_DIGITS)
  return digits ? Number(digits) / 100 : null
}

/** "1.500,00", without the currency symbol. */
export const formatAmount = (value: number): string =>
  value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
