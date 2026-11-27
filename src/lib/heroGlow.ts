import { unstable_cache } from 'next/cache'
import sharp from 'sharp'

import type { Page } from '@/payload-types'

import { getWebInternalURL } from '@/utilities/getURL'

export type HeroGlow = { from: string; to: string }

const hex = (n: number) => Math.round(n).toString(16).padStart(2, '0')

/** Mean colour of a block of an RGB buffer, with saturation boosted so the glow reads as a colour, not grey. */
function average(data: Buffer, width: number, x0: number, x1: number, y0: number, y1: number) {
  let r = 0
  let g = 0
  let b = 0
  let n = 0
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const i = (y * width + x) * 3
      r += data[i]
      g += data[i + 1]
      b += data[i + 2]
      n++
    }
  }
  return vivid(r / n, g / n, b / n)
}

/** Keeps the hue of the average colour but makes it bright and saturated (the raw average is muddy from dark pixels). */
function vivid(r: number, g: number, b: number) {
  const max = Math.max(r, g, b) / 255
  const min = Math.min(r, g, b) / 255
  const d = max - min
  let h = 0
  if (d > 0) {
    if (max === r / 255) h = ((g - b) / 255 / d) % 6
    else if (max === g / 255) h = (b - r) / 255 / d + 2
    else h = (r - g) / 255 / d + 4
  }
  h = (h * 60 + 360) % 360
  // HSL(h, 90%, 60%) -> RGB
  const s = 0.9
  const l = 0.6
  const c = (1 - Math.abs(2 * l - 1)) * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = l - c / 2
  const [r1, g1, b1] =
    h < 60
      ? [c, x, 0]
      : h < 120
        ? [x, c, 0]
        : h < 180
          ? [0, c, x]
          : h < 240
            ? [0, x, c]
            : h < 300
              ? [x, 0, c]
              : [c, 0, x]
  return `#${hex((r1 + m) * 255)}${hex((g1 + m) * 255)}${hex((b1 + m) * 255)}`
}

const compute = unstable_cache(
  async (url: string): Promise<HeroGlow | null> => {
    try {
      const absolute = url.startsWith('http') ? url : `${getWebInternalURL()}${url}`
      const res = await fetch(absolute)
      if (!res.ok) return null
      const { data, info } = await sharp(Buffer.from(await res.arrayBuffer()))
        .flatten({ background: '#1d2c5c' })
        .resize(60, 30, { fit: 'fill' })
        .removeAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true })
      const { width, height } = info
      const top = Math.floor(height * 0.7)
      // Bottom strip of the photo: its left and right ends are what sits above the panel.
      return {
        from: average(data, width, 0, Math.floor(width * 0.35), top, height),
        to: average(data, width, Math.floor(width * 0.65), width, top, height),
      }
    } catch {
      return null
    }
  },
  ['hero-glow-v2'],
  { tags: ['pages'] },
)

/** Colours for the shadow under the quick-links panel, taken from the hero image. */
export async function getHeroGlow(hero: Page['hero'] | undefined): Promise<HeroGlow | undefined> {
  const media = hero?.media
  if (!media || typeof media !== 'object' || !media.url) return undefined
  return (await compute(`${media.url}${media.updatedAt ? `?${media.updatedAt}` : ''}`)) ?? undefined
}
