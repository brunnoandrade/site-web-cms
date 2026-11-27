import React from 'react'

import type { TabsBlock as TabsBlockProps } from '@/payload-types'

import { TabsClient } from './Client'

export const TabsBlock: React.FC<TabsBlockProps> = ({ tabs, ariaLabel }) => (
  <section className="bg-lilac-50 text-white lg:p-2">
    {/* Same cap as the spotlight section: zooming out or a very large screen does not stretch it. */}
    <div className="mx-auto max-w-[120rem]">
      <TabsClient label={ariaLabel} tabs={tabs ?? []} />
    </div>
  </section>
)
