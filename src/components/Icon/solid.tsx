import type { LucideProps } from 'lucide-react'
import React from 'react'

/** Filled icons of the Digio home design (lucide only has outlines). One path on a 24px grid. */
const solid = (d: string) => {
  const SolidIcon: React.FC<LucideProps> = (props) => (
    <svg fill="currentColor" height="24" viewBox="0 0 24 24" width="24" {...(props as object)}>
      <path clipRule="evenodd" d={d} fillRule="evenodd" />
    </svg>
  )
  return SolidIcon
}

const PHONE =
  'M7 1h10a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2ZM7.5 4v13.5h9V4Zm4.5 15a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8Z'

export const solidIcons: Partial<Record<string, React.FC<LucideProps>>> = {
  banknote: solid(
    'M2 5h20v14H2Zm10 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM4 7v2.5h2.5V7Zm13.5 7.5V17H20v-2.5Z',
  ),
  'bar-chart': solid('M3 3h2v16h16v2H3Zm4 7h3v7H7Zm5-4h3v11h-3Zm5 7h3v4h-3Z'),
  bell: solid(
    'M12 22a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2Zm6-6v-5c0-3.1-1.6-5.6-4.5-6.3V4a1.5 1.5 0 0 0-3 0v.7C7.6 5.4 6 7.9 6 11v5l-2 2v1h16v-1Z',
  ),
  'circle-check': solid(
    'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-2 15-5-5 1.4-1.4 3.6 3.6 7.6-7.6L19 8Z',
  ),
  'credit-card': solid(
    'M4 4h16a2 2 0 0 1 2 2v2H2V6a2 2 0 0 1 2-2Zm-2 7h20v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z',
  ),
  'install-mobile': solid(
    'M7 1h7v2.5H7.5v14h9V15H19v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm5 18a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8ZM17 3h2v5.2l1.6-1.6L22 8l-4 4-4-4 1.4-1.4L17 8.2Z',
  ),
  smartphone: solid(PHONE),
  wrench: solid(
    'm22.7 19-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4Z',
  ),
}
