'use client'

import { RelationshipField, useConfig, useFormFields } from '@payloadcms/ui'
import type { RelationshipFieldClientComponent } from 'payload'
import React, { useEffect, useState } from 'react'

import { hasFlatHelp } from '@/lib/helpStyle'
import type { Tenant } from '@/payload-types'

/**
 * The category of a question is only used by the flat help center (see lib/helpStyle): the field
 * shows only when the document's property has that structure. The value is kept either way.
 * A field condition cannot do this: it only receives the property ID.
 */
export const HelpCategoryField: RelationshipFieldClientComponent = (props) => {
  const { config } = useConfig()
  const tenant = useFormFields(([fields]) => fields.tenant?.value) as number | string | undefined
  const [result, setResult] = useState<{ tenant: number | string; visible: boolean }>()

  useEffect(() => {
    if (!tenant) return
    const controller = new AbortController()

    fetch(`${config.routes.api}/tenants/${tenant}?depth=0&select[helpStyle]=true`, {
      credentials: 'include',
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const doc = (await response.json()) as Pick<Tenant, 'helpStyle'>
        setResult({ tenant, visible: hasFlatHelp(doc) })
      })
      .catch(() => {
        // Showing an unused field is harmless; hiding a needed one is not.
        if (!controller.signal.aborted) setResult({ tenant, visible: true })
      })

    return () => controller.abort()
  }, [config.routes.api, tenant])

  // Hidden while the property is unknown, so the field does not flash on screen.
  if (!result?.visible || result.tenant !== tenant) return null

  return <RelationshipField {...props} />
}
