'use client'

import { getTranslation } from '@payloadcms/translations'
import { FieldDescription, FieldError, FieldLabel, useField, useTranslation } from '@payloadcms/ui'
import type { SelectFieldClientComponent } from 'payload'
import React from 'react'

import { Icon } from '@/components/Icon'

/**
 * Replaces the dropdown of an icon select by a grid showing each drawing. Native radios, so the
 * arrow keys and screen readers work as in any radio group.
 */
export const IconPicker: SelectFieldClientComponent = ({ field, path: pathProp, readOnly }) => {
  const { i18n } = useTranslation()
  const { disabled, path, setValue, showError, value } = useField<string | null>({
    potentiallyStalePath: pathProp,
  })
  const locked = Boolean(readOnly || disabled)
  const options = field.options.map((option) =>
    typeof option === 'string' ? { value: option, label: option } : option,
  )
  // Option and field labels here are plain or { pt, en } texts.
  const labelOf = (label: unknown) =>
    getTranslation(label as Record<string, string> | string, i18n) as string
  const selected = options.find((option) => option.value === value)

  return (
    <div className={`field-type icon-picker${showError ? ' error' : ''}`}>
      <FieldLabel as="span" label={field.label} path={path} required={field.required} />
      <FieldError path={path} showError={showError} />
      <fieldset className="icon-picker__grid" disabled={locked}>
        <legend className="icon-picker__legend">{labelOf(field.label || field.name)}</legend>
        {options.map((option) => {
          const label = labelOf(option.label)
          return (
            <label className="icon-picker__option" key={option.value} title={label}>
              <input
                aria-label={label}
                checked={value === option.value}
                name={path}
                onChange={() => setValue(option.value)}
                type="radio"
                value={option.value}
              />
              <Icon name={option.value} size={22} strokeWidth={1.75} />
            </label>
          )
        })}
      </fieldset>
      <div className="icon-picker__footer">
        <span>
          {selected
            ? labelOf(selected.label)
            : i18n.language === 'en'
              ? 'No icon selected'
              : 'Nenhum ícone escolhido'}
        </span>
        {selected && !locked && !field.required && (
          <button onClick={() => setValue(null)} type="button">
            {i18n.language === 'en' ? 'Remove icon' : 'Remover ícone'}
          </button>
        )}
      </div>
      <FieldDescription description={field.admin?.description} path={path} />
    </div>
  )
}
