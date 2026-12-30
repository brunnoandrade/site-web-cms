import type { Metadata, Viewport } from 'next'
import { draftMode } from 'next/headers'
import React from 'react'

import { AdminBar } from '@/components/AdminBar'
import { AnchorScroll } from '@/components/AnchorScroll'
import { DraftBanner } from '@/components/DraftBanner'
import { HandTalk } from '@/components/HandTalk'
import { JsonLd } from '@/components/JsonLd'
import { Tracking } from '@/components/Tracking'
import { ClickEvents } from '@/components/Tracking/ClickEvents'
import { UberClickIds } from '@/components/Tracking/UberClickIds'
import { appNode, siteNodes } from '@/lib/jsonld'
import { siteSearchPath } from '@/lib/helpStyle'
import { themeColorOf, themeStyle } from '@/lib/themes'
import { setCurrentTenant } from '@/lib/currentTenant'
import { requireTenant } from '@/lib/tenant'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { robotsOf, seoDescription } from '@/utilities/seo'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import { getCMSPublicURL } from '@/utilities/getURL'

// Tenants are rendered on the first request and cached (ISR); nothing is prerendered at build.
export function generateStaticParams() {
  return []
}

type Args = {
  children: React.ReactNode
  params: Promise<{ tenant: string }>
}

export default async function TenantLayout({ children, params }: Args) {
  const { tenant: tenantSlug } = await params
  const tenant = await requireTenant(tenantSlug)
  setCurrentTenant(tenant.slug)
  const { isEnabled } = await draftMode()

  return (
    <div data-theme={tenant.themePreset ?? undefined} style={themeStyle(tenant.themePreset)}>
      <AnchorScroll />
      <JsonLd
        data={[
          ...siteNodes(tenant, siteSearchPath(tenant)),
          ...(appNode(tenant) ? [appNode(tenant)!] : []),
        ]}
      />
      {children}
      {/* Last, so it sticks to the bottom of the screen: the site headers own the top. Preview
          only: the admin bar asks the CMS for /api/users/me on load, so on the public site every
          visitor made that request (a console error when the CMS host is not reachable). */}
      {isEnabled && (
        <div className="sticky bottom-0 z-[70]">
          <DraftBanner />
          <AdminBar cmsURL={getCMSPublicURL()} />
        </div>
      )}
      {/* Event names of the current Digio site (its GTM container). */}
      {!isEnabled && tenant.slug === 'digio' && <ClickEvents />}
      {/* Ids and classes that the GTM container of the current Uber Conta site waits for. */}
      {!isEnabled && tenant.slug === 'uber-conta' && <UberClickIds />}
      {!isEnabled && <HandTalk avatar={tenant.handTalk?.avatar} token={tenant.handTalk?.token} />}
      {!isEnabled && (
        <Tracking
          consentBanner={tenant.tracking?.consentBanner}
          ga4Id={tenant.tracking?.ga4Id}
          gtmId={tenant.tracking?.gtmId}
          privacyUrl={tenant.tracking?.privacyUrl}
          consentMessage={tenant.tracking?.consentMessage}
          consentAcceptLabel={tenant.tracking?.consentAcceptLabel}
          consentRefuseLabel={tenant.tracking?.consentRefuseLabel}
          privacyLabel={tenant.tracking?.privacyLabel}
          tenant={tenant.slug}
        />
      )}
    </div>
  )
}

export async function generateMetadata({ params }: Omit<Args, 'children'>): Promise<Metadata> {
  const { tenant: tenantSlug } = await params
  const tenant = await requireTenant(tenantSlug)

  const mediaOf = (image: typeof tenant.favicon) =>
    image && typeof image === 'object' && image.url ? getMediaUrl(image.url) : undefined
  const favicon = mediaOf(tenant.favicon)
  const appIcon = mediaOf(tenant.appIcon)

  return {
    metadataBase: new URL(tenant.siteUrl),
    description: seoDescription(tenant),
    openGraph: mergeOpenGraph({
      siteName: tenant.name,
      url: `${tenant.siteUrl}/`,
      description: seoDescription(tenant),
    }),
    twitter: {
      card: 'summary_large_image',
    },
    robots: robotsOf(tenant),
    manifest: '/manifest.webmanifest',
    // The property's own icons; without them, the platform's (public/).
    icons: {
      icon: favicon
        ? [{ url: favicon, type: 'image/png' }]
        : [
            { url: '/favicon.ico', sizes: '32x32' },
            { url: '/favicon.svg', type: 'image/svg+xml' },
          ],
      apple: appIcon ?? '/icons/apple-touch-icon.png',
    },
  }
}

export async function generateViewport({ params }: Omit<Args, 'children'>): Promise<Viewport> {
  const tenant = await requireTenant((await params).tenant)
  const themeColor = themeColorOf(tenant)
  return themeColor ? { themeColor } : {}
}
