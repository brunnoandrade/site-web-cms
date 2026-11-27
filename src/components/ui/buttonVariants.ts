import { cva } from 'class-variance-authority'

// Separate from button.tsx ('use client') so server components can use the classes too.
// Shared by every theme: the defaults are pill buttons, and a theme changes them only through the
// --button-* variables (see lib/themes.ts). Never change a fallback to restyle one property.
export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--button-radius,9999px)] font-[var(--button-weight,600)] transition-colors ease-[ease-in-out] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        /** Primary button on light backgrounds (navy unless the theme says otherwise). */
        default:
          'bg-[var(--button-default-bg,var(--color-navy-900))] text-white hover:bg-[var(--button-default-hover,var(--color-navy-700))] digio:active:bg-[var(--button-default-active)]',
        /** White on dark backgrounds (navy, blue). */
        inverse:
          'bg-white text-navy-900 hover:bg-[var(--button-inverse-hover,var(--color-lilac-100))] active:bg-[var(--button-inverse-active,var(--color-lilac-100))]',
        /** Turquoise highlight (e.g. "Abrir conta" on the navy header). */
        accent:
          'bg-[var(--button-accent-bg,var(--color-turquoise-400))] text-[var(--button-accent-fg,var(--color-navy-900))] hover:bg-[var(--button-accent-hover,var(--color-turquoise-300))] digio:active:bg-[var(--button-accent-active)]',
        secondary: 'bg-lilac-100 text-navy-900 hover:bg-[#dde1f3]',
        /** Takes the text color of the section (works on light and dark). */
        outline:
          'border-[length:var(--button-outline-width,2px)] border-[color:var(--button-outline-border,currentColor)] bg-transparent hover:border-current hover:bg-current/10',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        ghost: 'hover:bg-current/10',
        link: 'text-brand-blue underline-offset-4 hover:underline',
      },
      size: {
        clear: '',
        default: 'h-[var(--button-h-md,2.75rem)] px-[var(--button-px-md,1.5rem)] text-sm',
        sm: 'h-[var(--button-h-sm,2.25rem)] px-[var(--button-px-sm,1rem)] text-sm',
        lg: 'h-14 px-[var(--button-px-lg,2rem)] text-base digio:max-lg:text-sm',
        icon: 'size-11',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)
