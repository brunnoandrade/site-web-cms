import type { CollectionSlug, DocumentViewServerProps } from 'payload'
import React, { type ReactNode } from 'react'

// Not exported by the package (the version is pinned in package.json): relative path on purpose.
import { VersionView } from '../../node_modules/@payloadcms/next/dist/views/Version/index.js'
import { versionAuthorLabel } from './author'
import { findElement, withProps } from './elements'

type Option = { label: ReactNode; value: number | string }

/**
 * Payload's version comparison saying who made the version being viewed and each version offered
 * for comparison.
 */
export async function VersionViewWithAuthor(props: DocumentViewServerProps) {
  const view = await VersionView(props as never)
  const screen = findElement(view, (p) => 'VersionToCreatedAtLabel' in p)
  const { collectionConfig, req } = props.initPageResult
  if (!screen || !collectionConfig) return view

  const toID = screen.props.versionToID as number | string
  const options = screen.props.versionFromOptions as Option[]
  const ids = [...new Set([toID, ...options.map((option) => option.value)])]
  const { docs } = await req.payload.findVersions({
    collection: collectionConfig.slug as CollectionSlug,
    depth: 0,
    overrideAccess: false,
    pagination: false,
    req,
    where: { id: { in: ids } },
  })

  const { language } = req.i18n
  const prefix = language === 'en' ? 'by' : 'por'
  const authors = new Map(
    docs.map((doc) => [
      String(doc.id),
      versionAuthorLabel(
        (doc.version as { lastChangedByName?: string | null }).lastChangedByName,
        language,
      ),
    ]),
  )
  const signed = (label: ReactNode, id: number | string) => (
    <span>
      {label}
      <span>
        {prefix} <strong>{authors.get(String(id)) ?? versionAuthorLabel(null, language)}</strong>
      </span>
    </span>
  )

  return (
    <>
      {withProps(view, screen, {
        VersionToCreatedAtLabel: signed(screen.props.VersionToCreatedAtLabel as ReactNode, toID),
        versionFromOptions: options.map((option) => ({
          ...option,
          label: signed(option.label, option.value),
        })),
      })}
    </>
  )
}
