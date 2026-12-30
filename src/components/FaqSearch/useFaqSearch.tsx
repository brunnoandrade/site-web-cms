'use client'

import { ArrowRight } from 'lucide-react'
import React, { useCallback, useEffect, useId, useState } from 'react'

import { MIN_QUERY_LENGTH, splitMatch, type FaqSuggestion } from '@/lib/faqSearch'
import { onCurrentSite } from '@/utilities/currentSite'
import { cn } from '@/utilities/ui'

const texts = {
  tooShort: `Por favor inserir ${MIN_QUERY_LENGTH} ou mais caracteres`,
  loading: 'Buscando…',
  empty: 'Nenhum resultado encontrado',
  error: 'Não foi possível buscar agora. Tente novamente.',
  suggestions: 'Perguntas encontradas',
} as const

type Result = { term: string; items: FaqSuggestion[]; failed?: boolean }

/**
 * Behaviour of the help center search box: the list opens on focus, asks for 3 characters,
 * highlights the first question, arrows move the highlight, Enter or a click open the question's
 * page and Esc closes. Returns the props of the input and of the list.
 */
export const useFaqSearch = (helpBaseUrl?: string | null) => {
  const listId = useId()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [result, setResult] = useState<Result | null>(null)
  const [active, setActive] = useState(0)

  const term = query.trim()
  const long = term.length >= MIN_QUERY_LENGTH
  // Results of an earlier text are never shown for the current one.
  const current = long && result?.term === term ? result : null
  // While the help center is on the current site, the questions open there (no trailing slash,
  // as its pages are written).
  const items = (current?.items ?? []).map((item) =>
    helpBaseUrl
      ? {
          ...item,
          href: onCurrentSite(item.href.replace(/\/$/, ''), '/central-de-ajuda', helpBaseUrl),
        }
      : item,
  )

  useEffect(() => {
    if (!long) return
    const controller = new AbortController()
    const timer = window.setTimeout(() => {
      fetch(`/api/help-suggest?q=${encodeURIComponent(term)}`, { signal: controller.signal })
        .then((response) => {
          if (!response.ok) throw new Error(String(response.status))
          return response.json() as Promise<{ items: FaqSuggestion[] }>
        })
        .then((data) => {
          setResult({ term, items: data.items })
          setActive(0)
        })
        .catch(() => {
          if (!controller.signal.aborted) setResult({ term, items: [], failed: true })
        })
    }, 150)
    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [term, long])

  // The highlighted question stays visible while moving with the arrows.
  useEffect(() => {
    if (open) document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: 'nearest' })
  }, [active, open, listId])

  const reset = useCallback(() => {
    setQuery('')
    setOpen(false)
    setActive(0)
  }, [])

  const inputProps = {
    'aria-activedescendant': open && items.length > 0 ? `${listId}-${active}` : undefined,
    'aria-autocomplete': 'list' as const,
    'aria-controls': listId,
    'aria-expanded': open,
    autoComplete: 'off',
    maxLength: 100,
    role: 'combobox',
    value: query,
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => {
      setQuery(event.target.value)
      setActive(0)
      setOpen(true)
    },
    onClick: () => setOpen(true),
    onFocus: () => setOpen(true),
    onKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault()
        setOpen(true)
        const step = event.key === 'ArrowDown' ? 1 : -1
        if (items.length > 0) setActive((active + step + items.length) % items.length)
      } else if (event.key === 'Enter') {
        event.preventDefault()
        const chosen = open ? items[active] : undefined
        if (chosen) window.location.assign(chosen.href)
      } else if (event.key === 'Tab') {
        setOpen(false)
      }
    },
  }

  const message = !long
    ? texts.tooShort
    : !current
      ? texts.loading
      : current.failed
        ? texts.error
        : items.length === 0
          ? texts.empty
          : null

  return {
    open,
    setOpen,
    reset,
    inputProps,
    listProps: { id: listId, query: term, items, active, message, onHighlight: setActive },
  }
}

type ListProps = ReturnType<typeof useFaqSearch>['listProps'] & { className?: string }

const Question: React.FC<{ text: string; query: string }> = ({ text, query }) => {
  const [before, match, after] = splitMatch(text, query)
  return (
    <>
      {before}
      {match && <mark className="bg-transparent font-bold text-inherit">{match}</mark>}
      {after}
    </>
  )
}

export const FaqSearchList: React.FC<ListProps> = ({
  id,
  query,
  items,
  active,
  message,
  onHighlight,
  className,
}) => (
  <div
    className={cn(
      'overflow-hidden rounded-3xl border border-solid border-black/10 bg-white p-2 text-left text-navy-900 shadow-[0_16px_40px_-12px_#1c204833]',
      className,
    )}
    // Keeps the focus in the input while clicking or dragging the scrollbar.
    onMouseDown={(event) => event.preventDefault()}
  >
    <p aria-live="polite" className={cn('m-0 text-sm', message && 'px-4 py-3')}>
      {message}
    </p>
    <div className="max-h-[19rem] overflow-y-auto [scrollbar-color:#1c204833_transparent] [scrollbar-width:thin]">
      <ul aria-label={texts.suggestions} className="m-0 list-none p-0" id={id} role="listbox">
        {items.map((item, index) => (
          <li key={item.href} role="presentation">
            <a
              aria-label={item.label}
              aria-selected={index === active}
              className={cn(
                'flex items-center gap-4 rounded-2xl px-4 py-3 text-navy-900 no-underline transition-colors duration-150 motion-reduce:transition-none',
                index === active && 'bg-lilac-50',
              )}
              href={item.href}
              id={`${id}-${index}`}
              onMouseMove={() => onHighlight(index)}
              role="option"
              tabIndex={-1}
            >
              <span className="min-w-0 flex-1">
                {item.topic && (
                  <span className="block text-xs font-medium leading-normal text-brand-blue">
                    {item.topic}
                  </span>
                )}
                <span className="block text-sm font-medium leading-snug">
                  <Question query={query} text={item.question} />
                </span>
              </span>
              <ArrowRight
                aria-hidden
                className={cn(
                  'size-4 shrink-0 text-[var(--button-accent-bg,var(--color-brand-blue))]',
                  index !== active && 'invisible',
                )}
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  </div>
)
