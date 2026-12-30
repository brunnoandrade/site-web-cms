'use client'

import type { Column } from 'payload'

import { Link, SearchFilter, SearchIcon, Table, useStepNav } from '@payloadcms/ui'
import React, { useEffect, useState } from 'react'

import { DesignSystemNotice } from './Notice'

type Item = { href: string; id: number | string; name: string; siteUrl: string; slug: string }

const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

/**
 * The properties of the user, to pick whose design system to open. Not a collection list, so it
 * reuses Payload's table and the class names of its list screens to look like them.
 */
export const DesignSystemList: React.FC<{ items: Item[] }> = ({ items }) => {
  const { setStepNav } = useStepNav()
  useEffect(() => setStepNav([{ label: 'Design System' }]), [setStepNav])

  const [search, setSearch] = useState('')
  const term = normalize(search.trim())
  const rows = items.filter((item) =>
    [item.name, item.slug, item.siteUrl].some((value) => normalize(value).includes(term)),
  )

  const column = (accessor: string, Heading: string, cells: React.ReactNode[]) =>
    ({
      accessor,
      active: true,
      field: { name: accessor, type: 'text' },
      Heading,
      renderedCells: cells,
    }) satisfies Column

  return (
    <div className="collection-list">
      <div className="collection-list__wrap">
        <header className="list-header">
          <div className="list-header__content">
            <div className="list-header__title-and-actions">
              <h1 className="list-header__title">Design System</h1>
            </div>
          </div>
        </header>
        <DesignSystemNotice />
        <div className="search-bar">
          <SearchIcon />
          <SearchFilter handleChange={setSearch} label="Buscar por Nome" />
        </div>
        {rows.length > 0 ? (
          <div className="collection-list__tables">
            <Table
              columns={[
                column(
                  'name',
                  'Nome',
                  rows.map((item) => (
                    <Link href={item.href} key={item.id} prefetch={false}>
                      {item.name}
                    </Link>
                  )),
                ),
                column(
                  'slug',
                  'Slug',
                  rows.map((item) => item.slug),
                ),
                column(
                  'siteUrl',
                  'URL pública',
                  rows.map((item) => item.siteUrl),
                ),
              ]}
              data={rows}
            />
          </div>
        ) : (
          <p>Nenhuma propriedade encontrada.</p>
        )}
      </div>
    </div>
  )
}
