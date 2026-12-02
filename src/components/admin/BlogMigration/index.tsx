'use client'

import { useTenantSelection } from '@payloadcms/plugin-multi-tenant/client'
import { Button, useTranslation } from '@payloadcms/ui'
import React, { useCallback, useEffect, useRef, useState } from 'react'

type Latest = {
  id: number
  mode: 'simulate' | 'migrate'
  status: 'running' | 'succeeded' | 'completed-with-problems' | 'failed' | 'interrupted'
  createdAt: string
  finishedAt?: string | null
  log?: string | null
}

type Status = {
  enabled: boolean
  tenant?: string
  tenantID?: number | string | null
  source?: string
  latest?: Latest | null
}

const texts = {
  pt: {
    title: 'Migração do blog (WordPress)',
    intro: (tenant?: string, source?: string) =>
      `Lê ${source} e grava os posts na propriedade "${tenant}". Pode ser repetida: o que não mudou no WordPress é pulado.`,
    simulate: 'Simular',
    migrate: 'Migrar',
    force: 'Reprocessar também os posts sem mudança',
    running: 'Em andamento…',
    confirm:
      'Migrar grava posts, categorias, autores e imagens nesta propriedade. Posts alterados no WordPress terão as edições feitas no CMS sobrescritas. Continuar?',
    failed: 'Não foi possível iniciar',
    log: 'Registro',
    modes: { simulate: 'Simulação', migrate: 'Migração' },
    status: {
      running: 'em andamento',
      succeeded: 'concluída',
      'completed-with-problems': 'concluída com pendências (ver registro)',
      failed: 'falhou',
      interrupted: 'interrompida (o servidor foi reiniciado)',
    },
  },
  en: {
    title: 'Blog migration (WordPress)',
    intro: (tenant?: string, source?: string) =>
      `Reads ${source} and writes the posts to the "${tenant}" property. It can be repeated: what did not change in WordPress is skipped.`,
    simulate: 'Simulate',
    migrate: 'Migrate',
    force: 'Also reprocess posts that did not change',
    running: 'Running…',
    confirm:
      'Migrate writes posts, categories, authors and images to this property. Posts changed in WordPress will have their CMS edits overwritten. Continue?',
    failed: 'Could not start',
    log: 'Log',
    modes: { simulate: 'Simulation', migrate: 'Migration' },
    status: {
      running: 'running',
      succeeded: 'succeeded',
      'completed-with-problems': 'completed with problems (see log)',
      failed: 'failed',
      interrupted: 'interrupted (the server restarted)',
    },
  },
}

/**
 * Panel above the posts list to start the WordPress blog migration. Only super-admins get it (the
 * status endpoint answers `enabled: false` to everyone else), and only while the property selected
 * in the admin is the one that receives the posts (Digio).
 */
export const BlogMigrationPanel: React.FC = () => {
  const { i18n } = useTranslation()
  const { selectedTenantID } = useTenantSelection()
  const tx = i18n.language === 'en' ? texts.en : texts.pt
  const [status, setStatus] = useState<Status | null>(null)
  const [force, setForce] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [starting, setStarting] = useState(false)
  const logRef = useRef<HTMLPreElement>(null)

  const load = useCallback(async () => {
    try {
      const res = await fetch('/api/blog-migrations/status', { credentials: 'include' })
      if (res.ok) setStatus((await res.json()) as Status)
    } catch {
      // Network blip: the next poll tries again.
    }
  }, [])

  const running = status?.latest?.status === 'running'

  useEffect(() => {
    let active = true
    fetch('/api/blog-migrations/status', { credentials: 'include' })
      .then((res) => (res.ok ? (res.json() as Promise<Status>) : null))
      .then((body) => active && body && setStatus(body))
      .catch(() => undefined)
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => void load(), 3000)
    return () => clearInterval(timer)
  }, [running, load])

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight
  }, [status?.latest?.log])

  const start = async (mode: 'simulate' | 'migrate') => {
    if (mode === 'migrate' && !window.confirm(tx.confirm)) return
    setStarting(true)
    setError(null)
    try {
      const res = await fetch('/api/blog-migrations/start', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode, force }),
      })
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string }
        setError(body.error ?? `${tx.failed} (${res.status})`)
      }
      await load()
    } finally {
      setStarting(false)
    }
  }

  // Only for the property that receives the migration (Digio), not for the others.
  if (
    !status?.enabled ||
    status.tenantID == null ||
    String(status.tenantID) !== String(selectedTenantID)
  ) {
    return null
  }
  const { latest } = status

  return (
    <div
      style={{
        marginBottom: 'var(--base)',
        padding: 'var(--base)',
        borderRadius: 'var(--style-radius-s, 4px)',
        background: 'var(--theme-elevation-50)',
        border: '1px solid var(--theme-elevation-150)',
      }}
    >
      <strong>{tx.title}</strong>
      <p style={{ margin: '4px 0 12px', color: 'var(--theme-elevation-600)' }}>
        {tx.intro(status.tenant, status.source)}
      </p>

      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <Button
          buttonStyle="secondary"
          size="medium"
          disabled={running || starting}
          onClick={() => void start('simulate')}
        >
          {tx.simulate}
        </Button>
        <Button
          buttonStyle="primary"
          size="medium"
          disabled={running || starting}
          onClick={() => void start('migrate')}
        >
          {tx.migrate}
        </Button>
        <label style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <input
            type="checkbox"
            checked={force}
            disabled={running}
            onChange={(event) => setForce(event.target.checked)}
          />
          {tx.force}
        </label>
        {running && <span>{tx.running}</span>}
      </div>

      {error && (
        <p role="alert" style={{ color: 'var(--theme-error-500)', margin: '12px 0 0' }}>
          {error}
        </p>
      )}

      {latest && (
        <div style={{ marginTop: 12 }}>
          <div>
            {tx.modes[latest.mode]}: {tx.status[latest.status]} ·{' '}
            {new Date(latest.createdAt).toLocaleString(i18n.language === 'en' ? 'en-US' : 'pt-BR')}
          </div>
          {latest.log && (
            <pre
              ref={logRef}
              aria-label={tx.log}
              style={{
                margin: '8px 0 0',
                maxHeight: 260,
                overflow: 'auto',
                padding: 'var(--base)',
                borderRadius: 'var(--style-radius-s, 4px)',
                background: 'var(--theme-bg)',
                border: '1px solid var(--theme-elevation-150)',
                fontSize: 12,
                lineHeight: 1.5,
                whiteSpace: 'pre-wrap',
              }}
            >
              {latest.log}
            </pre>
          )}
        </div>
      )}
    </div>
  )
}
