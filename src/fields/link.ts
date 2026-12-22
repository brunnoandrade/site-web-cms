import type { Field, GroupField } from 'payload'

import { hrefValidationMessage } from '@/routes'

import deepMerge from '@/utilities/deepMerge'
import { t } from '../utilities/labels'

export type LinkAppearances = 'default' | 'outline' | 'link'

export const appearanceOptions: Record<
  LinkAppearances,
  { label: ReturnType<typeof t>; value: string }
> = {
  default: {
    label: t('Padrão', 'Default'),
    value: 'default',
  },
  outline: {
    label: t('Contorno', 'Outline'),
    value: 'outline',
  },
  link: {
    label: t('Link (texto sublinhado)', 'Link (underlined text)'),
    value: 'link',
  },
}

/**
 * Postgres limits names to 63 characters. The default name is kept whenever it fits; only deeply
 * nested links in version tables (header mega menu) get the shortened form.
 */
const linkTypeEnumName = ({ tableName }: { tableName?: string }) => {
  const name = `enum_${tableName}_type`
  return name.length <= 63 ? name : name.replace('_version_', '_').replace('_categories_', '_cat_')
}

type LinkType = (options?: {
  appearances?: LinkAppearances[] | false
  disableLabel?: boolean
  overrides?: Partial<GroupField>
  /** `false`: the whole link may be left empty (the site then renders nothing). */
  required?: boolean
  /** Which type the editor starts with. Changing it changes the column default (needs a migration). */
  defaultType?: 'reference' | 'custom'
  /** Which appearance a new link starts with. Changing it changes the column default (needs a migration). */
  defaultAppearance?: LinkAppearances
}) => Field

export const link: LinkType = ({
  appearances,
  disableLabel = false,
  overrides = {},
  required = true,
  defaultType = 'reference',
  defaultAppearance = 'default',
} = {}) => {
  const linkResult: GroupField = {
    name: 'link',
    type: 'group',
    admin: {
      hideGutter: true,
    },
    fields: [
      {
        type: 'row',
        fields: [
          {
            name: 'type',
            type: 'radio',
            enumName: linkTypeEnumName,
            label: t('Tipo de link', 'Link type'),
            defaultValue: defaultType,
            admin: {
              layout: 'horizontal',
              width: '50%',
            },
            options: [
              {
                label: t('Página ou post do site', 'Internal link'),
                value: 'reference',
              },
              {
                label: t('Endereço (URL)', 'Custom URL'),
                value: 'custom',
              },
            ],
          },
          {
            name: 'newTab',
            type: 'checkbox',
            admin: {
              style: {
                alignSelf: 'flex-end',
              },
              width: '50%',
            },
            label: t('Abrir em nova aba', 'Open in new tab'),
          },
        ],
      },
    ],
  }

  const linkTypes: Field[] = [
    {
      name: 'reference',
      type: 'relationship',
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'reference',
      },
      label: t('Página ou post', 'Document to link to'),
      relationTo: ['pages', 'posts'],
      required,
    },
    {
      name: 'url',
      type: 'text',
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'custom',
      },
      label: t('Endereço (URL)', 'Custom URL'),
      required,
      // Allowlist of schemes: no javascript:, data:, //host.
      validate: (value: unknown) => (!required && !value) || hrefValidationMessage(value),
    },
  ]

  if (!disableLabel) {
    linkTypes.map((linkType) => ({
      ...linkType,
      admin: {
        ...linkType.admin,
        width: '50%',
      },
    }))

    linkResult.fields.push({
      type: 'row',
      fields: [
        ...linkTypes,
        {
          name: 'label',
          type: 'text',
          admin: {
            width: '50%',
          },
          label: t('Texto do link', 'Label'),
          required,
        },
      ],
    })
  } else {
    linkResult.fields = [...linkResult.fields, ...linkTypes]
  }

  if (appearances !== false) {
    let appearanceOptionsToUse = [appearanceOptions.default, appearanceOptions.outline]

    if (appearances) {
      appearanceOptionsToUse = appearances.map((appearance) => appearanceOptions[appearance])
    }

    linkResult.fields.push({
      name: 'appearance',
      type: 'select',
      label: t('Aparência', 'Appearance'),
      admin: {
        description: t('Escolha como o link é exibido.', 'Choose how the link should be rendered.'),
      },
      defaultValue: defaultAppearance,
      options: appearanceOptionsToUse,
    })
  }

  return deepMerge(linkResult, overrides)
}
