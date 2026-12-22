import type { Block } from 'payload'

import { link } from '../../fields/link'
import { t } from '../../utilities/labels'

/**
 * Loan simulator card ("Crédito do Trabalhador"). Put it right after a Digio hero: on desktop it
 * floats over the bottom right of the photo, on phones it is a strip under the hero. With margin,
 * rate and term it estimates the amount in the browser (src/lib/loanSimulator.ts); without them it
 * only shows the example values. Nothing is sent: proposals are F2.
 *
 * Field names are database columns: renaming one needs a migration (config.test.ts).
 */
export const LoanSimulator: Block = {
  slug: 'loanSimulator',
  interfaceName: 'LoanSimulatorBlock',
  labels: {
    singular: t('Simulador de crédito', 'Loan simulator'),
    plural: t('Simuladores de crédito', 'Loan simulators'),
  },
  fields: [
    { name: 'title', label: t('Título', 'Title'), type: 'textarea', admin: { rows: 2 } },
    { name: 'question', label: t('Pergunta', 'Question'), type: 'text' },
    {
      name: 'example',
      label: t('Valor de exemplo', 'Example amount'),
      type: 'text',
      admin: { description: t('Valor inicial do campo. Ex.: R$ 1.500,00', 'Initial value.') },
    },
    {
      name: 'resultLabel',
      label: t('Texto do resultado', 'Result label'),
      type: 'text',
      admin: { description: t('Ex.: Você recebe até', 'E.g. You receive up to') },
    },
    {
      name: 'resultValue',
      label: t('Valor do resultado', 'Result value'),
      type: 'text',
      admin: {
        description: t(
          'Só aparece sem o cálculo. Ex.: R$ 14.850,00',
          'Only shown without the calculation.',
        ),
      },
    },
    {
      name: 'marginPercent',
      label: t('Margem: parcela máxima (% do salário)', 'Margin: max. installment (% of salary)'),
      type: 'number',
      min: 0,
      max: 100,
      admin: { description: t('Ex.: 35', 'E.g. 35') },
    },
    {
      name: 'monthlyRatePercent',
      label: t('Taxa de juros (% ao mês)', 'Monthly interest rate (%)'),
      type: 'number',
      min: 0,
      admin: {
        description: t(
          'Ex.: 2,4. O cálculo não inclui IOF, tarifas nem seguro.',
          'E.g. 2.4. The estimate leaves out IOF, fees and insurance.',
        ),
      },
    },
    {
      name: 'termMonths',
      label: t('Prazo (meses)', 'Term (months)'),
      type: 'number',
      min: 1,
      validate: (value: number | null | undefined) =>
        value == null || (Number.isInteger(value) && value > 0) || 'Use um número inteiro.',
    },
    link({
      appearances: false,
      required: false,
      overrides: {
        name: 'button',
        label: t('Botão (ex.: "Simular")', 'Button (e.g. "Simulate")'),
      },
    }),
  ],
}
