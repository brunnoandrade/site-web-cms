'use client'

import React, { useEffect, useRef, useState } from 'react'

import { cn } from '@/utilities/ui'

import { Loading } from './shared'

export const screens = [
  { label: 'Celular', width: 375, height: 740 },
  { label: 'Tablet', width: 768, height: 1024 },
  { label: 'Desktop', width: 1280, height: 800 },
]

export const Options: React.FC<{
  label: string
  options: { value: string; label: string }[]
  value: string
  onChange: (value: string) => void
}> = ({ label, options, value, onChange }) => (
  <div aria-label={label} className="flex flex-wrap items-center gap-1 text-xs" role="group">
    <span className="mr-1 text-neutral-500">{label}</span>
    {options.map((option) => (
      <button
        aria-pressed={value === option.value}
        className={cn(
          'rounded-md border px-2 py-1',
          value === option.value
            ? 'border-blue-600 bg-blue-50 text-blue-700'
            : 'border-neutral-300 bg-white',
        )}
        key={option.value}
        onClick={() => onChange(option.value)}
        type="button"
      >
        {option.label}
      </button>
    ))}
  </div>
)

/** Address of a sample, under this page's own address and in the property's URL form. */
const sampleAddress = (address: string) => {
  // A page of the site itself (help center).
  if (address.startsWith('/')) return address

  const { pathname } = window.location
  const slash = pathname.endsWith('/')
  return `${pathname.replace(/\/$/, '')}/${address}${slash ? '/' : ''}`
}

/** Real pages of the site (help center) carry the admin bar, which is not part of the example. */
const hideAdminBar = (event: React.SyntheticEvent<HTMLIFrameElement>) => {
  const page = event.currentTarget.contentDocument
  if (!page) return
  const style = page.createElement('style')
  style.textContent = '.admin-bar { display: none !important; }'
  page.head.appendChild(style)
}

/** The frame of one address, with a spinner until its page loads. Keyed by the address. */
const LiveSample: React.FC<{ address: string; title: string; style: React.CSSProperties }> = ({
  address,
  title,
  style,
}) => {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      <iframe
        className="absolute top-0 origin-top-left rounded-lg border border-neutral-300 bg-white"
        onLoad={(event) => {
          hideAdminBar(event)
          setLoaded(true)
        }}
        src={sampleAddress(address)}
        style={style}
        title={title}
      />
      {/* Covers the page while it is still being drawn. */}
      {!loaded && <Loading className="rounded-lg bg-white" label="Carregando o exemplo…" />}
    </>
  )
}

/**
 * A sample in its own frame, as wide as the chosen screen, so the block's breakpoints are the real
 * ones; wider than the space, it is scaled down.
 */
export const Screen: React.FC<{
  address: string
  title: string
  screen: (typeof screens)[number]
}> = ({ address, title, screen }) => {
  const stage = useRef<HTMLDivElement>(null)
  const [space, setSpace] = useState(0)

  useEffect(() => {
    const element = stage.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => setSpace(entry.contentRect.width))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const scale = space ? Math.min(1, space / screen.width) : 1

  return (
    <div className="relative w-full" ref={stage} style={{ height: screen.height * scale }}>
      {space > 0 ? (
        <LiveSample
          address={address}
          key={address}
          style={{
            width: screen.width,
            height: screen.height,
            transform: `scale(${scale})`,
            left: Math.max(0, (space - screen.width * scale) / 2),
          }}
          title={title}
        />
      ) : (
        <Loading label="Carregando o exemplo…" />
      )}
    </div>
  )
}
