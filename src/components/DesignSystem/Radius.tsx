'use client'

import React, { useEffect, useRef, useState } from 'react'

import { radii, type RadiusToken } from '@/lib/designSystem/catalog'
import { cn } from '@/utilities/ui'

import { chromeText, originOf, PageTitle, themeOf, type Origin, type PageProps } from './shared'

const RadiusSample: React.FC<{ radius: RadiusToken; origin: Origin }> = ({ radius, origin }) => {
  const shape = useRef<HTMLDivElement>(null)
  const [value, setValue] = useState('')

  useEffect(() => {
    if (!shape.current) return
    const pixels = parseFloat(getComputedStyle(shape.current).borderTopLeftRadius)
    setValue(pixels > 999 ? 'pílula' : `${pixels}px`)
  }, [])

  return (
    <li className={cn(chromeText, 'rounded-lg border border-neutral-200 bg-white p-4')}>
      <div
        className={cn('mb-3 h-20 border-2 border-blue-600 bg-blue-50', radius.className)}
        ref={shape}
      />
      <p className="text-xs font-semibold">
        {radius.label} <span className="font-mono font-normal">{value}</span>
      </p>
      <p className="text-xs text-neutral-500">{radius.usage}</p>
      <code className="mt-1 block text-[11px] break-all text-neutral-500">
        {radius.variable} · {origin}
      </code>
    </li>
  )
}

export const Radius: React.FC<PageProps> = ({ preset }) => (
  <section>
    <PageTitle title="Cantos" />
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] gap-3">
      {radii.map((radius) => (
        <RadiusSample
          key={radius.label}
          origin={originOf(themeOf(preset), radius.variable)}
          radius={radius}
        />
      ))}
    </ul>
  </section>
)
