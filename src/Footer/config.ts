import type { CollectionConfig } from 'payload'

import { tenantRoles } from '@/access/roles'
import { layoutPreview, layoutReadAccess, layoutVersions } from '@/fields/layoutDrafts'
import { link } from '@/fields/link'
import { tenantName } from '@/fields/tenantName'
import { revalidateFooter } from './hooks/revalidateFooter'
import { rememberLive } from '../utilities/liveDocument'

/**
 * One footer per tenant: a collection handled as a global by the multi-tenant plugin
 * (`isGlobal`), since Payload globals cannot be scoped to a tenant.
 */
export const Footer: CollectionConfig = {
  slug: 'footer',
  labels: { singular: 'Rodapé', plural: 'Rodapé' },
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
    ...layoutPreview('footer'),
  },
  fields: [
    tenantName,
    {
      name: 'logo',
      label: 'Logo',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description:
          'Digio: opcional, versão para fundo escuro (PNG ou WebP); sem ela, vale a marca padrão.',
      },
    },
    {
      name: 'logoMobile',
      label: 'Logo (celular)',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Opcional. Sem ela, vale a logo principal em todas as telas.' },
    },
    {
      name: 'highlightImage',
      label: 'Imagem de destaque, ex.: cartão (layout Uber Conta)',
      type: 'upload',
      relationTo: 'media',
    },
    {
      // Link columns (e.g. "Conta digital", "Empréstimos", "Institucional").
      name: 'columns',
      label: 'Colunas de links',
      type: 'array',
      maxRows: 6,
      fields: [
        { name: 'title', label: 'Título da coluna', type: 'text', required: true },
        {
          name: 'stack',
          label: 'Empilhar sob a coluna anterior (Digio)',
          type: 'checkbox',
          admin: {
            description: 'No computador, fica abaixo da coluna anterior em vez de abrir uma nova.',
          },
        },
        {
          name: 'links',
          label: 'Links',
          type: 'array',
          maxRows: 10,
          fields: [
            link({ appearances: false }),
            {
              name: 'image',
              label: 'Imagem no lugar do texto (ex.: selo da loja de apps)',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description:
                  'Se preenchida, o link aparece como imagem; o rótulo vira o texto alternativo.',
              },
            },
          ],
        },
      ],
    },
    {
      name: 'legalText',
      label: 'Texto legal (razão social, CNPJ etc.)',
      type: 'textarea',
    },
    {
      name: 'socialsTitle',
      label: 'Texto acima das redes sociais (layout Digio)',
      type: 'text',
      admin: { placeholder: 'Siga o Digio' },
    },
    {
      name: 'socials',
      label: 'Redes sociais (layout Digio)',
      type: 'array',
      maxRows: 9,
      admin: { initCollapsed: true },
      fields: [
        {
          name: 'network',
          label: 'Rede',
          type: 'select',
          required: true,
          options: [
            'instagram',
            'tiktok',
            'x',
            'facebook',
            'linkedin',
            'youtube',
            'spotify',
            'blog',
          ].map((value) => ({ label: value, value })),
        },
        { name: 'url', label: 'Endereço', type: 'text', required: true },
      ],
    },
    {
      name: 'appTitle',
      label: 'Texto antes dos botões das lojas (layout Digio)',
      type: 'text',
      admin: { placeholder: 'Baixe o App' },
    },
    { name: 'googlePlayUrl', label: 'Endereço na Google Play (layout Digio)', type: 'text' },
    { name: 'appStoreUrl', label: 'Endereço na App Store (layout Digio)', type: 'text' },
    {
      name: 'whatsappUrl',
      label: 'WhatsApp flutuante: link no computador (layout Digio)',
      type: 'text',
      admin: {
        description:
          'Vale para o site todo; cada página pode trocar. Vazio (aqui e na página), o botão não aparece.',
      },
    },
    {
      name: 'whatsappMobileUrl',
      label: 'WhatsApp flutuante: link no celular (layout Digio)',
      type: 'text',
      admin: { description: 'Abaixo de 1024px. Vazio: o mesmo do computador.' },
    },
    {
      name: 'whatsappQr',
      label: 'WhatsApp flutuante: imagem do QR code (layout Digio)',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description:
          'Aparece só no computador, no cartão do botão. Deve levar ao mesmo destino do link do computador.',
      },
    },
    {
      // Digio: "Central de Atendimento", "SAC", "Ouvidoria"... A group with several items spans
      // as many columns; on phones each group is an accordion.
      name: 'serviceGroups',
      label: 'Canais de atendimento, em grupos (layout Digio)',
      type: 'array',
      maxRows: 8,
      admin: { initCollapsed: true },
      fields: [
        { name: 'title', label: 'Título do grupo', type: 'text', required: true },
        {
          name: 'items',
          label: 'Canais',
          type: 'array',
          required: true,
          minRows: 1,
          maxRows: 4,
          fields: [
            { name: 'name', label: 'Nome (ex.: Empréstimos)', type: 'text' },
            { name: 'hours', label: 'Horário', type: 'text' },
            {
              name: 'lines',
              label: 'Telefones',
              type: 'array',
              maxRows: 4,
              fields: [
                {
                  name: 'label',
                  label: 'Descrição (ex.: Capitais e regiões metropolitanas)',
                  type: 'text',
                },
                { name: 'phone', label: 'Telefone', type: 'text', required: true },
              ],
            },
            { name: 'linkLabel', label: 'Texto do link (ex.: Acessar pelo link)', type: 'text' },
            { name: 'linkUrl', label: 'Endereço do link', type: 'text' },
          ],
        },
      ],
    },
    {
      name: 'address',
      label: 'Endereço (layout Digio)',
      type: 'text',
    },
    {
      name: 'credit',
      label: 'Crédito (ex.: parceria)',
      type: 'text',
      admin: { description: '**texto** fica em negrito.' },
    },
    {
      name: 'navItems',
      label: 'Links da base (ex.: parceria, política)',
      type: 'array',
      fields: [
        link({
          appearances: false,
        }),
      ],
      maxRows: 6,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Footer/RowLabel#RowLabel',
        },
      },
    },
  ],
  versions: layoutVersions,
  hooks: {
    beforeChange: [rememberLive],
    afterChange: [revalidateFooter],
  },
}
