'use client'

import { Spinner, useConfig, useRouteTransition, useStepNav } from '@payloadcms/ui'
import React, { useEffect, useRef, useState } from 'react'

import { DesignSystemNotice } from './Notice'
import { useFollowTenantSelector } from './useFollowTenantSelector'

const widths = [
  { label: 'Ajustar', value: null },
  { label: 'Celular 375', value: 375 },
  { label: 'Tablet 768', value: 768 },
  { label: 'Desktop 1440', value: 1440 },
]

const baseClass = 'design-system'

/** The catalog in an iframe, at a chosen screen width; wider than the space, it is scaled down. */
export const DesignSystemFrame: React.FC<{
  tenantID: number | string
  name: string
  src: string
}> = ({ tenantID, name, src }) => {
  const [width, setWidth] = useState<number | null>(null)
  const [loaded, setLoaded] = useState(false)
  const { isTransitioning } = useRouteTransition()
  const stage = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ width: 0, height: 0 })

  const { config } = useConfig()
  const listURL: `/${string}` = `${config.routes.admin as `/${string}`}/design-system`
  const switching = useFollowTenantSelector(tenantID, listURL)
  const { setStepNav } = useStepNav()
  useEffect(
    () => setStepNav([{ label: 'Design System', url: listURL }, { label: name }]),
    [listURL, name, setStepNav],
  )

  useEffect(() => {
    const element = stage.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) =>
      setSize({ width: entry.contentRect.width, height: entry.contentRect.height }),
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const scale = width && size.width ? Math.min(1, size.width / width) : 1

  return (
    <div className={baseClass}>
      <div className={`${baseClass}__toolbar`}>
        <h1>Design System · {name}</h1>
        <div aria-label="Largura da tela" className={`${baseClass}__widths`} role="group">
          {widths.map((option) => (
            <button
              aria-pressed={width === option.value}
              key={option.label}
              onClick={() => setWidth(option.value)}
              type="button"
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
      <DesignSystemNotice />
      <div className={`${baseClass}__stage`} ref={stage}>
        {/* Only in the browser: a frame sent by the server could load before `onLoad` is heard. */}
        {size.width > 0 && (
          <iframe
            allow="clipboard-write"
            onLoad={() => setLoaded(true)}
            src={src}
            style={
              width
                ? {
                    width,
                    height: size.height / scale,
                    transform: `scale(${scale})`,
                    left: Math.max(0, (size.width - width * scale) / 2),
                  }
                : { width: '100%', height: '100%' }
            }
            title={`Design system de ${name}`}
          />
        )}
        {/* A transition alone may be the user leaving for another page. */}
        {(!loaded || (switching && isTransitioning)) && (
          <div className={`${baseClass}__loading`} role="status">
            <Spinner loadingText="Carregando o design system…" />
          </div>
        )}
      </div>
    </div>
  )
}
