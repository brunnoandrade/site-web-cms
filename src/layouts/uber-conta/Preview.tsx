'use client'

import React from 'react'

import type { Footer, Header } from '@/payload-types'

import { useDocumentPreview } from '@/components/LivePreview/useDocumentPreview'

import { FooterView } from './FooterView'
import { HeaderClient } from './Header.client'

/** Header and footer in the admin's live preview: they follow the form being edited. */
export const HeaderPreview: React.FC<{ initialData: Header; cmsURL: string; siteName: string }> = ({
  initialData,
  cmsURL,
  siteName,
}) => <HeaderClient data={useDocumentPreview('header', initialData, cmsURL)} siteName={siteName} />

export const FooterPreview: React.FC<{ initialData: Footer; cmsURL: string; name: string }> = ({
  initialData,
  cmsURL,
  name,
}) => <FooterView data={useDocumentPreview('footer', initialData, cmsURL)} name={name} />
