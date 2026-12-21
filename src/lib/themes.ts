import type React from 'react'

import { digioTokens } from './digioTokens'

/**
 * Visual identity per property. Every preset overrides the color tokens of `globals.css`
 * (`@theme`), so the blocks keep their class names (`bg-navy-900`, `text-turquoise-400`, ...) and
 * only the palette changes. Token names are historical: `navy` is the dark section color,
 * `turquoise` the accent on dark backgrounds, `lilac` the light section color.
 *
 * Themes must not affect each other: shared files keep their own value as the fallback of a
 * variable, or use the `digio:` variant (docs/design-system.md, "Isolamento entre temas").
 *
 * Adding a theme: add the preset here and its option in src/collections/Tenants.
 */
export type ThemePreset = 'digio' | 'uber-conta'

const themes: Record<ThemePreset, Record<string, string>> = {
  // Digio: every color comes from the design system tokens (lib/digioTokens.ts).
  digio: {
    ...digioTokens,
    '--color-navy-950': 'var(--ds-color1-900)',
    '--color-navy-900': 'var(--ds-color1-800)',
    '--color-navy-800': 'var(--ds-color1-800)',
    '--color-navy-700': 'var(--ds-color1-700)',
    '--color-turquoise-400': 'var(--ds-color5-500)',
    '--color-turquoise-300': 'var(--ds-color5-300)',
    '--color-brand-blue': 'var(--ds-color1-500)',
    '--color-brand-blue-dark': 'var(--ds-color1-600)',
    '--color-coral-400': 'var(--ds-color2-400)',
    '--color-lilac-100': 'var(--ds-gray-100)',
    '--color-lilac-50': 'var(--ds-gray-50)',
    '--color-mist': 'var(--ds-color1-200)',
    '--color-ink-700': 'var(--ds-gray-700)',
    '--color-ink-600': 'var(--ds-gray-500)',
    // Semantic colors (shadcn/ui names), following the semantic tokens of the design system.
    '--foreground': 'var(--ds-color1-800)',
    '--card': 'var(--ds-gray-50)',
    '--card-foreground': 'var(--ds-color1-800)',
    '--popover-foreground': 'var(--ds-color1-800)',
    '--primary': 'var(--ds-color2-500)',
    '--secondary': 'var(--ds-gray-100)',
    '--secondary-foreground': 'var(--ds-color1-800)',
    '--muted': 'var(--ds-gray-100)',
    '--muted-foreground': 'var(--ds-gray-500)',
    '--accent': 'var(--ds-color5-500)',
    '--accent-foreground': 'var(--ds-color1-800)',
    '--destructive': 'var(--ds-color6-500)',
    '--border': 'var(--ds-gray-200)',
    '--input': 'var(--ds-gray-300)',
    '--ring': 'var(--ds-color1-500)',
    '--success': 'var(--ds-color4-500)',
    '--warning': 'var(--ds-color3-500)',
    '--error': 'var(--ds-color6-500)',
    // Content width from 1280px: 1128px of content plus the 2rem side padding (design margin 76px).
    '--container-max': '74.5rem',
    // Corner radius scale of the design system: 8, 16, 20, 32px and round.
    '--radius-3xl': '1.25rem',
    // Vertical space of the sections from 992px: 80px, as in the home design.
    '--section-py-lg': '5rem',
    // Buttons: 8px corners, SemiBold.
    '--button-radius': '0.5rem',
    '--button-weight': '600',
    '--button-px-lg': '1.25rem',
    // Medium and small sizes: 48 and 40px high, 16 and 12px of side padding.
    '--button-h-md': '3rem',
    '--button-px-md': '1rem',
    '--button-h-sm': '2.5rem',
    '--button-px-sm': '0.75rem',
    // Primary button (red, hover navy, darker red while pressed).
    '--button-default-bg': 'var(--ds-color2-500)',
    '--button-default-hover': 'var(--ds-color1-800)',
    '--button-default-active': 'var(--ds-color2-600)',
    '--button-accent-active': 'var(--ds-color2-600)',
    '--button-accent-bg': 'var(--ds-color2-500)',
    '--button-accent-fg': '#ffffff',
    '--button-accent-hover': 'var(--ds-color1-800)',
    // Tertiary (outline) button: 1px at 36% of the text color, solid on hover.
    '--button-outline-width': '1px',
    '--button-outline-border': 'color-mix(in srgb, currentColor 36%, transparent)',
    // Card that turns blue on hover ("Empréstimos"): background and small label.
    '--card-hover-bg': 'var(--ds-color1-500)',
    '--card-hover-eyebrow': 'var(--ds-color5-100)',
    // Component colors: each has the original value as fallback where it is used.
    '--nav-hover': 'var(--ds-color5-500)',
    // Measured on the home design: brighter than the nearest design system blue (color1-600).
    '--footer-from': '#0051cb',
    '--menu-panel-bg': 'var(--ds-gray-50)',
    '--menu-promo-from': 'var(--ds-color1-600)',
    '--menu-promo-to': 'var(--ds-color1-700)',
    '--quick-links-hover': 'var(--ds-gray-200)',
    '--quick-links-glow-to': 'var(--ds-color2-400)',
    '--faq-tabs-active': 'var(--ds-color1-500)',
    // The open question stays navy; blue is only for hover and focus.
    '--faq-tabs-open': 'var(--color-navy-900)',
    '--video-steps-bg': '#001435',
    '--spotlight-bg': '#102258',
    '--spotlight-glow-core': 'rgba(180, 208, 255, 0.85)',
    '--spotlight-glow-from': 'rgba(20, 98, 240, 0.95)',
    '--spotlight-glow-to': 'rgba(14, 72, 200, 0.5)',
    '--final-cta-bg':
      // Measured on the 2026-12-18 design.
      'linear-gradient(to bottom, var(--ds-gray-50) 0%, var(--ds-gray-50) 40%, #e8edf6 47%, #d5e0f3 51%, #bbcfed 56.5%, #9bb9e7 62%, #75a0e0 67%, #5189db 72.5%, #3375d5 78%, #1b64d0 83%, #0d5bce 88.5%, #0454cc 94%, var(--footer-from) 100%)',
  },
  'uber-conta': {
    '--color-navy-950': '#000000',
    '--color-navy-900': '#000000',
    '--color-navy-800': '#1a1a1a',
    '--color-navy-700': '#262626',
    '--color-turquoise-400': '#6f9bf0',
    '--color-turquoise-300': '#9bb9f5',
    '--color-brand-blue': '#2466df',
    '--color-brand-blue-dark': '#1a4fb5',
    '--color-lilac-100': '#e8e8e8',
    '--color-lilac-50': '#f3f3f3',
    '--color-ink-700': '#333333',
    '--color-ink-600': '#595959',
    // Uber Conta buttons: rounded rectangle (.6rem), regular weight, 1.7rem side padding.
    '--button-radius': '0.6rem',
    '--button-weight': '400',
    '--button-px-lg': '1.7rem',
    // Light button: #ebebeb on hover, #d6d6d6 while pressed (current site).
    '--button-inverse-hover': '#ebebeb',
    '--button-inverse-active': '#d6d6d6',
    // Sections: 2.5rem of vertical padding, 6rem from 992px.
    '--section-py': '2.5rem',
    '--section-py-md': '2.5rem',
    '--section-py-lg': '6rem',
    // Typefaces of the current site: Uber Move Text for body copy, Uber Move for headings.
    '--font-sans': "'Uber Move Text', ui-sans-serif, system-ui, sans-serif",
    '--font-heading': "'Uber Move', ui-sans-serif, system-ui, sans-serif",
    // Font weights of the current site (Uber Move Text): light supporting text, regular links,
    // medium testimonial quotes. Titles stay at 600.
    '--weight-support': '300',
    '--weight-link': '400',
    '--weight-quote': '500',
  },
}

/** CSS variables of the tenant theme; unknown presets fall back to Digio. */
export const themeStyle = (preset?: string | null): React.CSSProperties =>
  (themes[preset as ThemePreset] ?? themes.digio) as React.CSSProperties

/** Browser theme color (address bar, splash) of a property; none keeps the browser's default. */
export const themeColorOf = (tenant: { themeColor?: string | null }): string | undefined =>
  tenant.themeColor || undefined
