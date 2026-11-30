import type { AdminViewServerProps } from 'payload'

import { DefaultTemplate } from '@payloadcms/next/templates'
import { Gutter } from '@payloadcms/ui'
import { redirect } from 'next/navigation'
import React from 'react'

import { getTenantIDsWithRoles, isSuperAdmin, TENANT_ROLES } from '@/access/roles'
import { designSystemPreviewPath } from '@/utilities/designSystemPreviewPath'

import { DesignSystemFrame } from './Frame'
import { DesignSystemList } from './List'

/**
 * Admin screen /admin/design-system: lists the properties of the user and, with ?propriedade=<id>,
 * shows the design system of the chosen one. Open to every user of the property; custom views have
 * no access control of their own, so it is checked here.
 */
export const DesignSystemView = async ({
  initPageResult,
  params,
  searchParams,
}: AdminViewServerProps) => {
  const { req, locale, permissions, visibleEntities } = initPageResult
  const { user, payload } = req

  if (!user) redirect(`${payload.config.routes.admin}/login`)

  const allowed = isSuperAdmin(user) ? null : getTenantIDsWithRoles(user, TENANT_ROLES).map(String)

  const { docs: tenants } = await payload.find({
    collection: 'tenants',
    depth: 0,
    limit: 100,
    sort: 'name',
    overrideAccess: true,
    req,
    select: { name: true, siteUrl: true, slug: true },
  })
  const visible = tenants.filter((tenant) => !allowed || allowed.includes(String(tenant.id)))

  // Looked up among the visible ones only: another property in the URL falls back to the list.
  const tenant = visible.find((item) => String(item.id) === searchParams?.propriedade)

  const src = tenant ? await designSystemPreviewPath(tenant.id, req) : null

  return (
    <DefaultTemplate
      i18n={req.i18n}
      locale={locale}
      params={params}
      payload={payload}
      permissions={permissions}
      req={req}
      searchParams={searchParams}
      user={user}
      visibleEntities={visibleEntities}
    >
      <Gutter>
        {tenant ? (
          src ? (
            <DesignSystemFrame key={tenant.id} name={tenant.name} src={src} tenantID={tenant.id} />
          ) : (
            <p>
              Não foi possível abrir o design system: a variável PREVIEW_SECRET não está
              configurada.
            </p>
          )
        ) : visible.length > 0 ? (
          <DesignSystemList
            items={visible.map(({ id, name, siteUrl, slug }) => ({
              href: `${payload.config.routes.admin}/design-system?propriedade=${id}`,
              id,
              name,
              siteUrl,
              slug,
            }))}
          />
        ) : (
          <p>Nenhuma propriedade disponível para o seu usuário.</p>
        )}
      </Gutter>
    </DefaultTemplate>
  )
}

export default DesignSystemView
