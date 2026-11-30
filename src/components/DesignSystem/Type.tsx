'use client'

import React, { useEffect, useRef, useState } from 'react'

import { typeStyles, type TypeStyle } from '@/lib/designSystem/catalog'
import { cn } from '@/utilities/ui'

import { chromeText, PageTitle, type PageProps } from './shared'

const TypeSample: React.FC<{ style: TypeStyle }> = ({ style }) => {
  const sample = useRef<HTMLParagraphElement & HTMLHeadingElement>(null)
  const [metrics, setMetrics] = useState('')
  const Tag = style.heading ? 'h3' : 'p'

  // Sizes change with the width of the screen: measured again on every resize.
  useEffect(() => {
    const element = sample.current
    if (!element) return
    const measure = () => {
      const css = getComputedStyle(element)
      const spacing = css.letterSpacing === 'normal' ? '' : ` · espaçamento ${css.letterSpacing}`
      setMetrics(
        `${parseFloat(css.fontSize)}px / ${parseFloat(css.lineHeight)}px · peso ${css.fontWeight}${spacing}`,
      )
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  return (
    <li className="rounded-lg border border-neutral-200 bg-white p-4">
      <div
        className={cn(
          chromeText,
          'mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1',
        )}
      >
        <p className="text-xs font-semibold">
          {style.label} <span className="font-normal text-neutral-500">· {style.usage}</span>
        </p>
        <p className="font-mono text-[11px] text-neutral-500">{metrics}</p>
      </div>
      {/* The theme's own font; color and weight come from the theme wrapper. */}
      <div style={{ fontFamily: 'var(--font-sans)' }}>
        <Tag className={style.className} ref={sample}>
          {style.sample}
        </Tag>
      </div>
      <code className="mt-3 block text-[11px] break-all text-neutral-500">{style.className}</code>
    </li>
  )
}

export const Type: React.FC<PageProps> = ({ preset }) => (
  <section>
    <PageTitle
      description="As medidas são as da largura atual da tela: troque a largura para comparar celular e desktop."
      title="Tipografia"
    />
    <ul className="flex flex-col gap-3">
      {typeStyles(preset).map((style) => (
        <TypeSample key={style.label} style={style} />
      ))}
    </ul>
  </section>
)
