import {
  Accessibility,
  ArrowLeftRight,
  Banknote,
  Bell,
  Briefcase,
  Car,
  ChartColumn,
  Check,
  CircleCheck,
  Clock,
  Diamond,
  DollarSign,
  CreditCard,
  Gift,
  Heart,
  IdCard,
  Landmark,
  Laptop,
  Lock,
  Percent,
  PiggyBank,
  QrCode,
  Receipt,
  ShieldCheck,
  Smartphone,
  TriangleAlert,
  Users,
  Wallet,
  Wrench,
  createLucideIcon,
  type LucideProps,
} from 'lucide-react'
import React from 'react'

// Not in lucide: drawn here with the same stroke style so it takes the same props.
const Tooth = createLucideIcon('Tooth', [
  [
    'path',
    {
      d: 'M12 5.5C10.5 3.8 8 3 6 4S3.5 7.5 4.5 10c.5 1.25 1 2 1.25 3.5.25 1.5.25 5.5 1.75 6.5s2-1.5 2.25-3c.25-1.5 1-2.5 2.25-2.5s2 1 2.25 2.5c.25 1.5.75 4 2.25 3s1.5-5 1.75-6.5c.25-1.5.75-2.25 1.25-3.5 1-2.5.5-5-1.5-6s-4.5-.2-6 1.5Z',
      key: 'tooth',
    },
  ],
])

// Same names as the CMS icon field (src/fields/icon.ts). Keep both lists in sync.
const icons = {
  accessibility: Accessibility,
  briefcase: Briefcase,
  diamond: Diamond,
  heart: Heart,
  'id-card': IdCard,
  laptop: Laptop,
  lock: Lock,
  'triangle-alert': TriangleAlert,
  users: Users,
  tooth: Tooth,
  bell: Bell,
  'circle-check': CircleCheck,
  'arrow-left-right': ArrowLeftRight,
  banknote: Banknote,
  car: Car,
  check: Check,
  'bar-chart': ChartColumn,
  clock: Clock,
  'dollar-sign': DollarSign,
  'credit-card': CreditCard,
  gift: Gift,
  landmark: Landmark,
  percent: Percent,
  'piggy-bank': PiggyBank,
  'qr-code': QrCode,
  receipt: Receipt,
  'shield-check': ShieldCheck,
  smartphone: Smartphone,
  wallet: Wallet,
  wrench: Wrench,
} as const

export type IconName = keyof typeof icons

/** Decorative icon (hidden from screen readers; the text next to it carries the meaning). */
export const Icon: React.FC<{ name?: string | null } & LucideProps> = ({ name, ...props }) => {
  const Component = name ? icons[name as IconName] : undefined
  return Component ? <Component aria-hidden focusable={false} {...props} /> : null
}
