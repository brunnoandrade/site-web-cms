'use client'

import { Link, useConfig, useDocumentInfo } from '@payloadcms/ui'
import React from 'react'

/** "Ver documentação do tema" in the Aparência tab of a property. */
export const DesignSystemTenantLink: React.FC = () => {
  const { config } = useConfig()
  const { id } = useDocumentInfo()

  // A property that was not saved yet has no design system to open.
  if (!id) return null

  return (
    <p
      className="field-type"
      style={{ margin: 'calc(var(--base) * -0.5) 0 calc(var(--base) * 1.5)' }}
    >
      <Link href={`${config.routes.admin}/design-system?propriedade=${id}`} prefetch={false}>
        Ver documentação do tema
      </Link>{' '}
      (mostra o tema salvo)
    </p>
  )
}
