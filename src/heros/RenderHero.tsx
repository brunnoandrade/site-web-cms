import React from 'react'

import type { Page } from '@/payload-types'

import { BrandHero } from '@/heros/BrandHero'
import { CoverHero } from '@/heros/CoverHero'
import { FullscreenHero } from '@/heros/FullscreenHero'

const heroes = {
  brand: BrandHero,
  cover: CoverHero,
  fullscreen: FullscreenHero,
}

export const RenderHero: React.FC<Page['hero']> = (props) => {
  const { type } = props || {}

  if (!type || type === 'none') return null

  const HeroToRender = heroes[type]

  if (!HeroToRender) return null

  return <HeroToRender {...props} />
}
