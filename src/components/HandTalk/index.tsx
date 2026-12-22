'use client'

import Script from 'next/script'
import React from 'react'

type Props = {
  token?: string | null
  avatar?: 'MAYA' | 'HUGO' | null
}

declare global {
  interface Window {
    HT?: new (config: { token: string; avatar: 'MAYA' | 'HUGO' }) => unknown
  }
}

// The plugin allows one instance per page and survives client navigations.
let started = false

/**
 * Hand Talk plugin of the property: Libras translation and assistive features
 * (docs/acessibilidade.md). Loaded when the browser is idle, so it does not weigh on the page load.
 * Without a token nothing is loaded.
 */
export const HandTalk: React.FC<Props> = ({ token, avatar }) => {
  if (!token) return null

  const start = () => {
    // Not inside an iframe (the admin's previews and catalog).
    if (started || !window.HT || window.self !== window.top) return
    started = true
    new window.HT({ token, avatar: avatar ?? 'MAYA' })
  }

  return (
    <Script
      id="hand-talk"
      onReady={start}
      src="https://plugin.handtalk.me/web/latest/handtalk.min.js"
      strategy="lazyOnload"
    />
  )
}
