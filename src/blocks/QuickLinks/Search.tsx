'use client'

import { SearchIcon, XIcon } from 'lucide-react'
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'

import { FaqSearchList, useFaqSearch } from '@/components/FaqSearch/useFaqSearch'
import { cn } from '@/utilities/ui'

type Layout = 'desktop' | 'phone'

type State = {
  id: string
  open: boolean
  setOpen: (open: boolean) => void
  /** Whether the open button takes the focus back on the next close. */
  returnFocusRef: React.RefObject<boolean>
}

const SearchState = createContext<State | null>(null)

const useSearch = () => {
  const state = useContext(SearchState)
  if (!state) throw new Error('QuickSearch components must be inside QuickSearchProvider')
  return state
}

/** Shared open state of the search box (the phone and desktop layouts each have their own). */
export const QuickSearchProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [open, setOpen] = useState(false)
  const id = useId()
  const returnFocusRef = useRef(true)
  return (
    <SearchState.Provider value={{ id, open, setOpen, returnFocusRef }}>
      {children}
    </SearchState.Provider>
  )
}

/** Id of one of the two boxes (phone and desktop). */
const boxId = (id: string, layout: Layout) => `${id}-${layout}`

/** Round magnifier button that opens the search box. */
export const QuickSearchButton: React.FC<{ layout: Layout }> = ({ layout }) => {
  const { id, open, setOpen, returnFocusRef } = useSearch()
  const ref = useRef<HTMLButtonElement>(null)
  const wasOpen = useRef(false)

  // Focus goes back to the button that is on screen when the box closes.
  useEffect(() => {
    if (wasOpen.current && !open && returnFocusRef.current && ref.current?.offsetParent) {
      ref.current.focus({ preventScroll: true })
    }
    wasOpen.current = open
  }, [open, returnFocusRef])

  return (
    <button
      aria-controls={boxId(id, layout)}
      aria-expanded={open}
      className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-lilac-100 text-navy-900 transition-colors duration-200 hover:bg-[var(--quick-links-hover,#e2e2e7)] digio:hover:bg-white digio:hover:text-[var(--button-accent-bg)] digio:focus-visible:bg-white digio:focus-visible:text-[var(--button-accent-bg)]"
      onClick={() => setOpen(true)}
      ref={ref}
      type="button"
    >
      <SearchIcon aria-hidden className="size-4" />
      <span className="sr-only">Buscar</span>
    </button>
  )
}

/**
 * Search box laid over its positioned parent: it opens from right to left and closes from left to
 * right (X button, Esc or a click outside the box). With an `action`, Enter goes to that search
 * page with `?q=`; without one, the box suggests help center questions (see `useFaqSearch`).
 */
export const QuickSearchForm: React.FC<{
  action: string | null
  layout: Layout
  placeholder?: string | null
  helpBaseUrl?: string | null
}> = ({ action, layout, placeholder, helpBaseUrl }) => {
  const { id, open, setOpen, returnFocusRef } = useSearch()
  const ref = useRef<HTMLDivElement>(null)
  const faq = useFaqSearch(helpBaseUrl)
  const resetFaq = faq.reset
  const suggests = action === null
  const input = useRef<HTMLInputElement>(null)
  const [value, setValue] = useState('')

  useEffect(() => {
    if (open && ref.current?.offsetParent) input.current?.focus({ preventScroll: true })
  }, [open])

  const close = useCallback(
    (focusButton = true) => {
      returnFocusRef.current = focusButton
      setValue('')
      resetFaq()
      setOpen(false)
    },
    [resetFaq, returnFocusRef, setOpen],
  )

  // A click outside closes the box on screen. The press must start outside too, so selecting the
  // typed text and releasing outside keeps it open. The focus stays where the person clicked.
  useEffect(() => {
    if (!open) return
    let pressedOutside = false
    const isOutside = (target: EventTarget | null) =>
      Boolean(ref.current?.offsetParent) && !ref.current?.contains(target as Node)
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e.target)
    }
    // Closes on `click`, not on press: on phones the row collapses and would move the target.
    const onClick = (e: MouseEvent) => {
      if (pressedOutside && isOutside(e.target)) close(false)
    }
    document.addEventListener('pointerdown', onPointerDown, true)
    document.addEventListener('click', onClick, true)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true)
      document.removeEventListener('click', onClick, true)
    }
  }, [open, close])

  return (
    // The list of suggestions is outside the form, whose clip-path would cut it off.
    <div
      className={cn(
        'absolute inset-0 z-10',
        layout === 'desktop' && 'max-lg:hidden',
        !open && 'pointer-events-none',
      )}
      onKeyDown={(e) => {
        if (e.key === 'Escape') close()
      }}
      ref={ref}
    >
      <form
        action={action ?? undefined}
        aria-hidden={!open}
        className={cn(
          'absolute inset-0 flex items-center gap-3 rounded-full bg-lilac-100 pl-5 pr-2 text-navy-900 ease-out motion-reduce:transition-none',
          // The visibility is only transitioned on the way out, so the input can be focused at once.
          open
            ? 'transition-[clip-path,opacity] duration-500 [clip-path:inset(0_0_0_0_round_9999px)]'
            : 'invisible opacity-0 transition-[clip-path,opacity,visibility] duration-500 [clip-path:inset(0_0_0_calc(100%-3rem)_round_9999px)]',
        )}
        id={boxId(id, layout)}
        onSubmit={suggests ? (e) => e.preventDefault() : undefined}
        role="search"
      >
        <SearchIcon aria-hidden className="size-4 shrink-0" />
        <input
          aria-label={suggests ? 'Buscar na Central de Ajuda' : 'Buscar no site'}
          autoComplete="off"
          className="h-full min-w-0 flex-1 bg-transparent pl-3 text-sm font-semibold outline-none placeholder:font-medium placeholder:text-navy-900/60 [&::-webkit-search-cancel-button]:hidden"
          maxLength={100}
          name="q"
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder || 'O que você procura?'}
          ref={input}
          required
          type="search"
          value={value}
          {...(suggests ? faq.inputProps : undefined)}
        />
        <button
          className="inline-flex size-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200 hover:bg-white hover:text-[var(--button-accent-bg,var(--color-navy-900))] focus-visible:bg-white"
          onClick={() => close()}
          type="button"
        >
          <XIcon aria-hidden className="size-4" />
          <span className="sr-only">Fechar busca</span>
        </button>
      </form>
      {suggests && open && faq.open && (
        <FaqSearchList {...faq.listProps} className="absolute inset-x-0 top-full mt-2" />
      )}
    </div>
  )
}

/** Desktop: content covered by the search box, faded out while it is open. */
export const QuickSearchCovered: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { open } = useSearch()
  return (
    <div
      className={cn(
        'duration-300 motion-reduce:transition-none',
        // As in the box: no visibility transition on the way back, so the content is usable at once.
        open ? 'transition-[opacity,visibility] lg:invisible lg:opacity-0' : 'transition-opacity',
      )}
    >
      {children}
    </div>
  )
}

/** Phones: row under the title that grows to make room for the search box. */
export const QuickSearchPhoneRow: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { open } = useSearch()
  return (
    <div
      className={cn(
        'grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none lg:hidden',
        open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
      )}
    >
      {/* Clipped only while closed or opening, so the list of suggestions can leave the row. */}
      <div
        className={cn(
          'min-h-0',
          open
            ? 'overflow-visible [transition-behavior:allow-discrete] [transition:overflow_0s_500ms] motion-reduce:transition-none'
            : 'overflow-hidden',
        )}
      >
        <div className="pb-6">
          <div className="relative h-12">{children}</div>
        </div>
      </div>
    </div>
  )
}
