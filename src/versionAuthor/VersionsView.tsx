import type { DocumentViewServerProps } from 'payload'
import React from 'react'

// Not exported by the package (the version is pinned in package.json): relative path on purpose.
import { VersionsView } from '../../node_modules/@payloadcms/next/dist/views/Versions/index.js'
import { versionAuthorLabel } from './author'
import { findElement, withProps } from './elements'

type VersionDoc = { version?: { lastChangedByName?: string | null } }

/**
 * Payload's version list with an "Alterado por" column. The view has no option for extra columns,
 * so the column is added to the element tree it returns.
 */
export async function VersionsViewWithAuthor(props: DocumentViewServerProps) {
  const view = await VersionsView(props as never)
  const list = findElement(view, (p) => Array.isArray((p.data as { docs?: unknown })?.docs))
  const table = findElement(view, (p) => Array.isArray(p.columns))
  // A Payload upgrade changed the screen: keep the native one (the e2e test catches it).
  if (!list || !table) return view

  const { language } = props.initPageResult.req.i18n
  const { docs } = list.props.data as { docs: VersionDoc[] }
  const [date, ...rest] = table.props.columns as unknown[]
  const author = {
    accessor: 'lastChangedByName',
    active: true,
    field: { name: '', type: 'text' },
    Heading: <span>{language === 'en' ? 'Changed by' : 'Alterado por'}</span>,
    renderedCells: docs.map((doc, i) => (
      <span key={i}>{versionAuthorLabel(doc.version?.lastChangedByName, language)}</span>
    )),
  }

  return <>{withProps(view, table, { columns: [date, author, ...rest] })}</>
}
