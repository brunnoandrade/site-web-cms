'use client'

import { getTranslation } from '@payloadcms/translations'
import { FieldDescription, FieldError, FieldLabel, useField, useTranslation } from '@payloadcms/ui'
import type { SelectFieldClientProps } from 'payload'
import React from 'react'

type Props = SelectFieldClientProps & {
  /** Address of the picture of each option, by value (lib/designSystem/blockThumbnails.ts). */
  pictures?: Record<string, string>
}

/**
 * Replaces the dropdown of a block's "style" select by cards with a picture of each look. Native
 * radios, so the arrow keys and screen readers work as in any radio group.
 */
export const StylePicker: React.FC<Props> = ({ field, path: pathProp, pictures, readOnly }) => {
  const { i18n } = useTranslation()
  const { disabled, path, setValue, showError, value } = useField<string | null>({
    potentiallyStalePath: pathProp,
  })
  const options = field.options.map((option) =>
    typeof option === 'string' ? { value: option, label: option } : option,
  )
  // Option and field labels here are plain or { pt, en } texts.
  const labelOf = (label: unknown) =>
    getTranslation(label as Record<string, string> | string, i18n) as string

  return (
    <div className={`field-type style-picker${showError ? ' error' : ''}`}>
      <FieldLabel as="span" label={field.label} path={path} required={field.required} />
      <FieldError path={path} showError={showError} />
      <fieldset className="style-picker__grid" disabled={Boolean(readOnly || disabled)}>
        <legend className="style-picker__legend">{labelOf(field.label || field.name)}</legend>
        {options.map((option) => (
          <label className="style-picker__option" key={option.value}>
            <input
              checked={value === option.value}
              name={path}
              onChange={() => setValue(option.value)}
              type="radio"
              value={option.value}
            />
            {pictures?.[option.value] ? (
              // The name next to it already says what the option is.
              // eslint-disable-next-line @next/next/no-img-element -- static admin thumbnail
              <img alt="" loading="lazy" src={pictures[option.value]} />
            ) : (
              <span className="style-picker__empty">
                {i18n.language === 'en' ? 'No picture' : 'Sem miniatura'}
              </span>
            )}
            <span className="style-picker__name">{labelOf(option.label)}</span>
          </label>
        ))}
      </fieldset>
      <FieldDescription description={field.admin?.description} path={path} />
    </div>
  )
}
