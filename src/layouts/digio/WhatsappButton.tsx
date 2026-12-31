import React from 'react'

import { Media } from '@/components/Media'
import { cn } from '@/utilities/ui'

import type { Whatsapp } from './whatsapp'

import { SocialIcon } from './SocialIcon'

const shared = {
  'aria-label': 'Falar pelo WhatsApp',
  'data-track-label': 'WhatsApp flutuante',
  rel: 'noopener noreferrer',
  target: '_blank',
}

const button = 'fixed bottom-5 right-5 z-40 rounded-full text-white'
const circle = 'place-items-center rounded-full bg-[#0dc153] shadow-lg'

/**
 * Floating WhatsApp button: always on the right of the screen, below the consent banner (z-50).
 * Phones have their own link and only the button. From 1024px, on hover or keyboard focus, a card with a QR code
 * comes out of it, growing with the button from right to left.
 */
export const WhatsappButton: React.FC<Whatsapp> = ({ url, mobileUrl, qr }) => (
  <>
    {/* Phones: its own address, only the button. */}
    <a {...shared} className={cn(button, circle, 'grid size-12 lg:hidden')} href={mobileUrl}>
      <SocialIcon className="size-6" network="whatsapp" />
    </a>
    <a
      {...shared}
      className={cn(
        button,
        'group block size-[4.375rem] max-lg:hidden lg:bottom-6 lg:right-8 xl:right-[4.75rem]',
      )}
      href={url}
    >
      {/* The card: starts as big as the button and grows with it, upwards and to the left. Its
        content keeps the final size, held to the right, and is uncovered as it grows. */}
      <span
        aria-hidden
        className="invisible absolute bottom-0 right-0 size-[4.375rem] overflow-hidden rounded-full bg-[#0a5c4f] shadow-lg transition-[width,height,visibility] duration-300 ease-out group-hover:visible group-hover:h-[6.875rem] group-hover:w-[29.5rem] group-focus-visible:visible group-focus-visible:h-[6.875rem] group-focus-visible:w-[29.5rem] motion-reduce:transition-none"
      >
        <span className="absolute right-0 top-1/2 flex w-[29.5rem] -translate-y-1/2 items-center gap-4 pl-[3.2rem] pr-[7.5rem]">
          {qr && (
            <span className="size-[5.25rem] shrink-0 overflow-hidden rounded-lg bg-white">
              <Media imgClassName="size-full" resource={qr} size="84px" />
            </span>
          )}
          <span className="text-base font-medium leading-[1.3]">
            {qr
              ? 'Para falar conosco escaneie o QR code ou clique no botão.'
              : 'Para falar conosco clique no botão.'}
          </span>
        </span>
      </span>
      <span
        className={cn(
          circle,
          'absolute bottom-0 right-0 grid size-full transition-[width,height] duration-300 ease-out motion-reduce:transition-none lg:group-hover:size-[6.875rem] lg:group-focus-visible:size-[6.875rem]',
        )}
      >
        <SocialIcon
          className="size-9 transition-[width,height] duration-300 motion-reduce:transition-none lg:group-hover:size-14 lg:group-focus-visible:size-14"
          network="whatsapp"
        />
      </span>
    </a>
  </>
)
