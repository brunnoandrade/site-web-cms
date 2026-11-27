import type { Field } from 'payload'

import { t } from '../utilities/labels'

/**
 * Icons available to editors (rendered with lucide-react in src/components/Icon).
 * Keep both lists in sync.
 */
export const ICONS = [
  { value: 'credit-card', label: t('Cartão', 'Card') },
  { value: 'qr-code', label: 'Pix / QR Code' },
  { value: 'wallet', label: t('Carteira', 'Wallet') },
  { value: 'piggy-bank', label: t('Investimento', 'Investment') },
  { value: 'banknote', label: t('Dinheiro', 'Money') },
  { value: 'receipt', label: t('Boleto / contas', 'Bills') },
  { value: 'smartphone', label: t('Celular', 'Phone') },
  { value: 'shield-check', label: t('Segurança', 'Security') },
  { value: 'car', label: t('Veículo', 'Vehicle') },
  { value: 'percent', label: t('Desconto / taxa', 'Discount / rate') },
  { value: 'gift', label: t('Benefício', 'Benefit') },
  { value: 'arrow-left-right', label: t('Transferência', 'Transfer') },
  { value: 'clock', label: t('Atendimento 24h', '24h support') },
  { value: 'landmark', label: t('Banco', 'Bank') },
  { value: 'wrench', label: t('Assistência', 'Assistance') },
  { value: 'dollar-sign', label: t('Cifrão', 'Dollar sign') },
  { value: 'check', label: t('Confirmação', 'Check') },
  { value: 'bar-chart', label: t('Gráfico', 'Chart') },
  { value: 'briefcase', label: t('Trabalho', 'Work') },
  { value: 'users', label: t('Pessoas', 'People') },
  { value: 'id-card', label: t('Documento', 'ID') },
  { value: 'heart', label: t('Coração', 'Heart') },
  { value: 'lock', label: t('Cadeado', 'Lock') },
  { value: 'laptop', label: t('Notebook', 'Laptop') },
  { value: 'accessibility', label: t('Acessibilidade', 'Accessibility') },
  { value: 'triangle-alert', label: t('Alerta', 'Alert') },
  { value: 'diamond', label: 'Pix' },
  { value: 'tooth', label: t('Dente / odonto', 'Tooth / dental') },
  { value: 'bell', label: t('Notificação', 'Notification') },
  { value: 'circle-check', label: t('Aprovado', 'Approved') },
] as const

export const iconField = (overrides: Partial<Field> = {}): Field =>
  ({
    name: 'icon',
    label: t('Ícone', 'Icon'),
    type: 'select',
    options: ICONS.map(({ value, label }) => ({ value, label })),
    ...overrides,
  }) as Field
