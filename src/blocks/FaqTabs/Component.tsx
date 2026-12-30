import React from 'react'

import type { FaqTabsBlock as Props } from '@/payload-types'

import { FaqTabsClient } from './Client'

/** Resolves the questions (already populated at depth 1+) and hands them to the interactive part. */
export const FaqTabsBlock: React.FC<Props> = ({
  appearance,
  heading,
  groups,
  expandAll,
  enableMoreLink,
  moreLink,
}) => {
  const tabs = (groups ?? [])
    .map((group) => ({
      id: group.id ?? group.label,
      label: group.label,
      faqs: (group.faqs ?? []).filter((faq) => typeof faq === 'object'),
    }))
    .filter((tab) => tab.faqs.length > 0)
  if (tabs.length === 0) return null

  return (
    <FaqTabsClient
      folder={appearance === 'folder'}
      expandAll={Boolean(expandAll)}
      heading={heading || 'Perguntas Frequentes'}
      moreLink={enableMoreLink ? moreLink : undefined}
      tabs={tabs}
    />
  )
}
