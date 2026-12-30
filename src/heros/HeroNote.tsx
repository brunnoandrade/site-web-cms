import React from 'react'

import type { Page } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { cn } from '@/utilities/ui'

import { disclaimerLinkAppearance, disclaimerLinkClass } from './linkAppearance'

/** Legal note of the Digio hero, with its optional link. */
export const HeroNote: React.FC<
  Pick<Page['hero'], 'disclaimer' | 'disclaimerLink'> & { className?: string }
> = ({ disclaimer, disclaimerLink, className }) =>
  disclaimer ? (
    <p
      className={cn(
        'text-xs leading-relaxed text-white/60 max-lg:text-center digio:max-lg:text-[0.625rem] digio:max-lg:leading-4',
        className,
      )}
    >
      {disclaimer}
      {disclaimerLink?.label && (
        <>
          {' '}
          <CMSLink
            {...disclaimerLink}
            appearance={disclaimerLinkAppearance(disclaimerLink.appearance)}
            className={disclaimerLinkClass(disclaimerLink.appearance, 'font-semibold underline')}
          />
        </>
      )}
    </p>
  ) : null
