import React from 'react'

import { ArrowRightIcon } from '@/components/ArrowRightIcon'
import { CMSLink } from '@/components/Link'
import { SocialIcon } from '@/layouts/digio/SocialIcon'
import { cn } from '@/utilities/ui'

type Props = React.ComponentProps<typeof CMSLink>

/** Main button of the Digio product blocks: arrow after the label, or the WhatsApp icon before it. */
export const CtaButton: React.FC<{ link: Props; className?: string; arrowOnly?: boolean }> = ({
  link,
  className,
  arrowOnly,
}) => {
  const whatsapp = !arrowOnly && /wa\.me|whatsapp\.com/.test(link.url ?? '')

  return (
    <CMSLink
      {...link}
      appearance="accent"
      className={cn('w-fit digio:hover:bg-navy-800', whatsapp && '[&_svg]:order-first', className)}
      size="lg"
    >
      {whatsapp ? (
        <SocialIcon className="size-5" network="whatsapp" />
      ) : (
        <ArrowRightIcon className="size-[15px]" />
      )}
    </CMSLink>
  )
}
