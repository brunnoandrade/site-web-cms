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
  { value: 'calendar', label: t('Calendário', 'Calendar') },
  { value: 'user', label: t('Pessoa', 'Person') },
  { value: 'file-text', label: t('Contrato', 'Contract') },
  { value: 'log-out', label: t('Desistência / saída', 'Withdrawal / exit') },
  { value: 'bookmark-check', label: t('Selo de aprovação', 'Approval mark') },
  { value: 'headset', label: t('Atendente', 'Agent') },
  { value: 'hand', label: t('Libras', 'Sign language') },
] as const

/** Shortcut bar: the shared icons plus the ones only it needs. */
export const SHORTCUT_ICONS = [
  ...ICONS,
  { value: 'install-mobile', label: t('Baixar no celular', 'Install on phone') },
] as const

/** Help center themes: the shared icons plus the ones only a theme needs. */
export const HELP_ICONS = [
  ...ICONS,
  { value: 'receipt-text', label: t('Fatura', 'Statement') },
  { value: 'monitor-smartphone', label: t('Cartão virtual', 'Virtual card') },
  { value: 'gauge', label: t('Limite', 'Limit') },
  { value: 'shopping-bag', label: t('Loja', 'Store') },
  { value: 'truck', label: t('Entrega', 'Delivery') },
  { value: 'smartphone-charging', label: t('Recarga', 'Top-up') },
  { value: 'scan-barcode', label: t('Código de barras', 'Barcode') },
  { value: 'nfc', label: t('Aproximação', 'Contactless') },
  { value: 'wallet-cards', label: t('Carteiras digitais', 'Digital wallets') },
  { value: 'hand-coins', label: t('Recebimento', 'Receiving') },
  { value: 'trending-up', label: t('Rendimento', 'Yield') },
  { value: 'handshake', label: t('Acordo', 'Agreement') },
  { value: 'shield-alert', label: t('Contestação', 'Dispute') },
  { value: 'badge-percent', label: 'Cashback' },
  { value: 'coins', label: t('Moedas', 'Coins') },
  { value: 'calendar-check', label: t('Débito automático', 'Direct debit') },
  { value: 'refresh-cw', label: t('Rotativo', 'Revolving') },
  { value: 'gem', label: t('Premium', 'Premium') },
  { value: 'repeat', label: t('Recorrência', 'Recurring') },
] as const

export const iconField = (overrides: Partial<Field> = {}): Field =>
  ({
    name: 'icon',
    label: t('Ícone', 'Icon'),
    type: 'select',
    options: ICONS.map(({ value, label }) => ({ value, label })),
    ...overrides,
  }) as Field
