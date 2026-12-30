import { Instagram } from 'lucide-react'
import React from 'react'

const filled = {
  fill: 'currentColor',
  viewBox: '0 0 24 24',
  'aria-hidden': true,
  focusable: false,
} as const

/** Social network icon (solid glyphs as in the design; only Instagram is outlined, from lucide). */
export const SocialIcon: React.FC<{ network: string; className?: string }> = ({
  network,
  className,
}) => {
  switch (network) {
    case 'instagram':
      return <Instagram aria-hidden className={className} />
    case 'facebook':
      return (
        <svg {...filled} className={className}>
          <path d="M13.4 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.2H7.5V13h2.7v8z" />
        </svg>
      )
    case 'linkedin':
      return (
        <svg {...filled} className={className}>
          <path d="M3.5 9h3.8v11.5H3.5zM5.4 3.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM9.8 9h3.6v1.6c.5-1 1.8-1.9 3.6-1.9 3.8 0 4.5 2.5 4.5 5.8v6h-3.8v-5.3c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8v5.4H9.8z" />
        </svg>
      )
    case 'youtube':
      return (
        <svg {...filled} className={className}>
          <path d="M23.5 6.7a3 3 0 0 0-2.1-2.1C19.5 4.1 12 4.1 12 4.1s-7.5 0-9.4.5A3 3 0 0 0 .5 6.7C0 8.6 0 12 0 12s0 3.4.5 5.3a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.3.5-5.3s0-3.4-.5-5.3zM9.6 15.4V8.6l6.2 3.4z" />
        </svg>
      )
    case 'x':
      return (
        <svg {...filled} className={className}>
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      )
    case 'tiktok':
      return (
        <svg {...filled} className={className}>
          <path d="M19.6 6.8a5 5 0 0 1-3.9-4.4V2h-3.5v13.4a2.9 2.9 0 1 1-2-2.8V9.1a6.4 6.4 0 1 0 5.5 6.3V9.2a8.4 8.4 0 0 0 4.9 1.6V7.3a4.9 4.9 0 0 1-1-.5z" />
        </svg>
      )
    case 'whatsapp':
      return (
        <svg {...filled} className={className}>
          <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.87 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88a9.82 9.82 0 0 1 6.99 2.9 9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zm8.41-18.3A11.81 11.81 0 0 0 12.05 0C5.5 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.31-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9a11.82 11.82 0 0 0-3.49-8.41z" />
        </svg>
      )
    case 'spotify':
      return (
        <svg {...filled} className={className}>
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.6 14.4a.6.6 0 0 1-.8.2c-2.2-1.4-5-1.6-8.3-.9a.6.6 0 1 1-.3-1.2c3.600-.8 6.700-.5 9.200 1a.6.6 0 0 1 .2.9zm1.2-2.700a.8.8 0 0 1-1 .3c-2.500-1.600-6.400-2-9.400-1.100a.8.8 0 0 1-.5-1.500c3.400-1 7.700-.5 10.600 1.300.4.200.500.700.3 1zm.1-2.800C14.800 9 9.700 8.800 6.800 9.700a1 1 0 1 1-.6-1.900c3.400-1 9-.8 12.500 1.300a1 1 0 0 1-.8 1.800z" />
        </svg>
      )
    case 'blog':
      // The blog has no glyph: its name, as in the design.
      return <span className="text-xs font-bold leading-6">Blog</span>
    default:
      return null
  }
}
