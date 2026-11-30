'use client'

import React, { useState } from 'react'

import type { Selection } from './shared'

const Row: React.FC<{ label: string; value: string }> = ({ label, value }) => {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // Clipboard blocked by the browser: the value stays selectable.
    }
  }

  return (
    <div className="border-t border-neutral-200 py-2">
      <dt className="text-[11px] font-medium text-neutral-500">{label}</dt>
      <dd className="flex items-start justify-between gap-2">
        <code className="min-w-0 text-xs break-words whitespace-pre-line">{value}</code>
        <button
          aria-label={`Copiar ${label.toLowerCase()}`}
          className="shrink-0 rounded border border-neutral-300 px-1.5 py-0.5 text-[11px] hover:bg-neutral-100"
          onClick={copy}
          type="button"
        >
          {copied ? 'Copiado' : 'Copiar'}
        </button>
      </dd>
    </div>
  )
}

export const Inspector: React.FC<{ selection: Selection | null }> = ({ selection }) => {
  if (!selection) {
    return <p className="text-xs text-neutral-500">Selecione um item para ver os detalhes.</p>
  }

  return (
    <>
      {selection.preview}
      {selection.title && <p className="mb-2 text-sm font-semibold">{selection.title}</p>}
      <dl>
        {selection.rows.map((row) => (
          <Row key={row.label} label={row.label} value={row.value} />
        ))}
      </dl>
    </>
  )
}
