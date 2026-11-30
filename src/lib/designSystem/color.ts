/** Color math of the design system catalog. */

export type RGB = { r: number; g: number; b: number; a: number }

/** `oklab()` to sRGB (https://bottosson.github.io/posts/oklab/). */
const fromOklab = (L: number, A: number, B: number, a: number): RGB => {
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3
  const channel = (linear: number) => {
    const c = linear <= 0.0031308 ? 12.92 * linear : 1.055 * linear ** (1 / 2.4) - 0.055
    return Math.round(Math.min(1, Math.max(0, c)) * 255)
  }
  return {
    r: channel(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    g: channel(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    b: channel(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
    a,
  }
}

/**
 * Reads a computed color: `rgb()`, `rgba()`, `oklab()` or `color(srgb ...)` (the last two are
 * results of `color-mix`).
 */
export const parseColor = (value: string): RGB | null => {
  const match = /^(rgba?|color|oklab)\((.*)\)$/.exec(value.trim())
  if (!match) return null

  const srgb = match[1] === 'color'
  if (srgb && !match[2].startsWith('srgb ')) return null

  const parts = match[2]
    .replace(/^srgb /, '')
    .split(/[\s,/]+/)
    .filter(Boolean)
    .map(Number)
  if (parts.length < 3 || parts.some(Number.isNaN)) return null

  if (match[1] === 'oklab') return fromOklab(parts[0], parts[1], parts[2], parts[3] ?? 1)

  const scale = srgb ? 255 : 1
  const [r, g, b, a = 1] = parts
  return { r: Math.round(r * scale), g: Math.round(g * scale), b: Math.round(b * scale), a }
}

export const toHex = ({ r, g, b, a }: RGB): string => {
  const hex = (channel: number) => channel.toString(16).padStart(2, '0')
  const alpha = a < 1 ? hex(Math.round(a * 255)) : ''
  return `#${hex(r)}${hex(g)}${hex(b)}${alpha}`
}

const luminance = ({ r, g, b }: RGB): number => {
  const linear = (channel: number) => {
    const c = channel / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b)
}

/** WCAG contrast ratio between two opaque colors (1 to 21). */
export const contrastRatio = (first: RGB, second: RGB): number => {
  const [light, dark] = [luminance(first), luminance(second)].sort((a, b) => b - a)
  return (light + 0.05) / (dark + 0.05)
}

/** Best WCAG level of normal text at this ratio. */
export const contrastLevel = (ratio: number): 'AAA' | 'AA' | 'AA (texto grande)' | 'Reprovado' => {
  if (ratio >= 7) return 'AAA'
  if (ratio >= 4.5) return 'AA'
  if (ratio >= 3) return 'AA (texto grande)'
  return 'Reprovado'
}
