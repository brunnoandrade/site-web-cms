'use client'

import React, { useSyncExternalStore } from 'react'

// Being inside a frame never changes for a loaded document.
const subscribe = () => () => {}

/**
 * Draft mode is a cookie: it outlives the preview tab and applies to every page of the site in this
 * browser, which reads as "my draft was published". This says so and offers the way out.
 * Not shown inside the admin's live preview iframe, which needs draft mode.
 */
export const DraftBanner: React.FC = () => {
  const standalone = useSyncExternalStore(
    subscribe,
    () => window.self === window.top,
    () => false,
  )

  if (!standalone) return null

  const exit = async () => {
    await fetch('/next/exit-preview')
    window.location.reload()
  }

  return (
    <div
      className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 bg-amber-300 px-4 py-2 text-sm text-black"
      role="status"
    >
      <span>
        <strong>Pré-visualização de rascunho.</strong> Só este navegador vê alterações não
        publicadas.
      </span>
      <button className="cursor-pointer font-semibold underline" onClick={exit} type="button">
        Sair e ver a versão publicada
      </button>
    </div>
  )
}
