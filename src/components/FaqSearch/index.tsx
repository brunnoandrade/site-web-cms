'use client'

import { SearchIcon } from 'lucide-react'
import React, { useId } from 'react'

import { FaqSearchList, useFaqSearch } from './useFaqSearch'

const placeholder = 'Digite aqui a sua busca'

/** Search box over the lower edge of the help center opening (topics structure). */
export const FaqSearch: React.FC = () => {
  const id = useId()
  const { open, setOpen, inputProps, listProps } = useFaqSearch()

  return (
    <div
      className="relative mx-auto max-w-[46.25rem] text-navy-900"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}
      role="search"
    >
      <label className="sr-only" htmlFor={id}>
        Buscar na Central de Ajuda
      </label>
      <SearchIcon
        aria-hidden
        className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2"
      />
      <input
        {...inputProps}
        className="block h-[4.5rem] w-full rounded-2xl border-2 border-solid border-transparent bg-white pl-14 pr-4 text-sm text-navy-900 shadow-[0_16px_40px_-12px_#1c204833] outline-none placeholder:text-navy-900/60 focus:border-brand-blue md:text-base"
        id={id}
        placeholder={placeholder}
        type="text"
      />
      {open && <FaqSearchList {...listProps} className="absolute inset-x-0 top-full z-50 mt-2" />}
    </div>
  )
}
