'use client'

import { Banner } from '@payloadcms/ui'
import React from 'react'

/** Warns that the design system screen is read-only and not finished yet. */
export const DesignSystemNotice: React.FC = () => (
  <Banner type="info">Tela apenas para visualização, ainda em desenvolvimento.</Banner>
)
