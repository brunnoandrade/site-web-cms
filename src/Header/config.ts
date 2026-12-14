import type { CollectionConfig } from 'payload'

import { tenantRoles } from '@/access/roles'
import { layoutPreview, layoutReadAccess, layoutVersions } from '@/fields/layoutDrafts'
import { iconField } from '@/fields/icon'
import { link } from '@/fields/link'
import { tenantName } from '@/fields/tenantName'
import { revalidateHeader } from './hooks/revalidateHeader'
import { rememberLive } from '../utilities/liveDocument'

/**
 * One header per tenant: a collection handled as a global by the multi-tenant plugin
 * (`isGlobal`), since Payload globals cannot be scoped to a tenant.
 */
export const Header: CollectionConfig = {
  slug: 'header',
  labels: { singular: 'Cabeçalho', plural: 'Cabeçalho' },
  access: {
    create: tenantRoles(['admin', 'editor']),
    delete: tenantRoles(['admin']),
    ...layoutReadAccess,
    update: tenantRoles(['admin', 'editor']),
  },
  admin: {
    group: 'Layout',
    // Standard list (filtered by the selected property); the property and last change as columns.
    useAsTitle: 'tenantName',
    defaultColumns: ['tenantName', '_status', 'updatedAt'],
    ...layoutPreview('header'),
  },
  fields: [
    tenantName,
    {
      name: 'enableCta',
      label: 'Botão em destaque (ex.: "Abrir conta")',
      type: 'checkbox',
    },
    link({
      appearances: false,
      overrides: {
        name: 'cta',
        label: 'Botão em destaque',
        admin: {
          condition: (_: unknown, siblingData: { enableCta?: boolean }) =>
            Boolean(siblingData?.enableCta),
        },
      },
    }),
    {
      name: 'logo',
      label: 'Logo (layout Digio: fundo claro)',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description:
          'Opcional, PNG ou WebP transparente. Sem ela, vale a marca padrão. O Uber Conta não usa este campo: o logo do cabeçalho é o SVG do deploy (public/brand/uber-conta-logo.svg).',
      },
    },
    {
      name: 'logoDark',
      label: 'Logo para fundo escuro, sobre o hero (layout Digio)',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Opcional, normalmente a versão branca. Sem ela, vale a marca padrão.',
      },
    },
    {
      name: 'categoriesLabel',
      label: 'Título da lista de categorias dos menus (layout Digio)',
      type: 'text',
      admin: { placeholder: 'Categorias' },
    },
    {
      // Card on the right of every mega menu (Digio layout).
      name: 'promo',
      label: 'Card de destaque dos menus (layout Digio)',
      type: 'group',
      fields: [
        { name: 'enable', label: 'Mostrar o card', type: 'checkbox' },
        {
          name: 'image',
          label: 'Imagem',
          type: 'upload',
          relationTo: 'media',
          admin: { condition: (_: unknown, s: { enable?: boolean }) => Boolean(s?.enable) },
        },
        iconField({
          admin: { condition: (_: unknown, s: { enable?: boolean }) => Boolean(s?.enable) },
        } as never),
        {
          name: 'title',
          label: 'Título',
          type: 'text',
          admin: { condition: (_: unknown, s: { enable?: boolean }) => Boolean(s?.enable) },
        },
        {
          name: 'description',
          label: 'Descrição (aparece ao passar o mouse)',
          type: 'textarea',
          admin: { condition: (_: unknown, s: { enable?: boolean }) => Boolean(s?.enable) },
        },
        link({
          appearances: false,
          overrides: {
            name: 'link',
            admin: { condition: (_: unknown, s: { enable?: boolean }) => Boolean(s?.enable) },
          },
        }),
      ],
    },
    {
      // A plain link, or a mega menu: a panel with a title, a description and columns of links.
      name: 'navItems',
      label: 'Itens do menu',
      type: 'array',
      maxRows: 8,
      fields: [
        {
          name: 'kind',
          label: 'Tipo',
          type: 'radio',
          defaultValue: 'link',
          admin: { layout: 'horizontal' },
          options: [
            { label: 'Link simples', value: 'link' },
            { label: 'Mega menu', value: 'mega' },
          ],
        },
        link({
          appearances: false,
          overrides: {
            admin: {
              hideGutter: true,
              condition: (_: unknown, siblingData: { kind?: string }) =>
                siblingData?.kind !== 'mega',
            },
          },
        }),
        {
          name: 'mega',
          label: 'Mega menu',
          type: 'group',
          admin: {
            condition: (_: unknown, siblingData: { kind?: string }) => siblingData?.kind === 'mega',
          },
          fields: [
            {
              name: 'label',
              label: 'Rótulo no menu (ex.: Pra você)',
              type: 'text',
              required: true,
            },
            { name: 'title', label: 'Título do painel', type: 'text' },
            {
              name: 'description',
              label: 'Descrição do painel (layout Uber Conta)',
              type: 'textarea',
            },
            {
              // Digio layout: categories on the left, the links of the chosen one in the middle.
              name: 'categories',
              label: 'Categorias (layout Digio)',
              type: 'array',
              maxRows: 6,
              admin: {
                description:
                  'Painel do Digio: lista de categorias à esquerda e, ao lado, os itens da categoria escolhida. Use "Colunas" só no layout Uber Conta.',
                initCollapsed: true,
              },
              fields: [
                { name: 'label', label: 'Nome da categoria', type: 'text', required: true },
                {
                  name: 'items',
                  label: 'Itens',
                  type: 'array',
                  maxRows: 8,
                  fields: [
                    iconField(),
                    { name: 'description', label: 'Descrição', type: 'textarea' },
                    link({ appearances: false }),
                  ],
                },
              ],
            },
            {
              name: 'enableFooterLink',
              label: 'Botão no fim da lista de categorias, ex.: Ver tudo (layout Digio)',
              type: 'checkbox',
            },
            link({
              appearances: false,
              overrides: {
                name: 'footerLink',
                admin: {
                  condition: (_: unknown, s: { enableFooterLink?: boolean }) =>
                    Boolean(s?.enableFooterLink),
                },
              },
            }),
            {
              name: 'groups',
              label: 'Colunas (layout Uber Conta)',
              type: 'array',
              maxRows: 8,
              fields: [
                {
                  name: 'label',
                  label: 'Título da coluna (opcional, ex.: Conta digital)',
                  type: 'text',
                },
                {
                  name: 'links',
                  label: 'Links',
                  type: 'array',
                  maxRows: 10,
                  fields: [link({ appearances: false })],
                },
              ],
            },
          ],
        },
      ],
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Header/RowLabel#RowLabel',
        },
      },
    },
  ],
  versions: layoutVersions,
  hooks: {
    beforeChange: [rememberLive],
    afterChange: [revalidateHeader],
  },
}
