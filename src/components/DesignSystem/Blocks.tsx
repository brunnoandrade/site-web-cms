'use client'

import { ArrowLeft, Search } from 'lucide-react'
import React, { useCallback, useState } from 'react'

import type { SampleGroup } from '@/lib/designSystem/examples'
import { cn } from '@/utilities/ui'

import { Options, Screen, screens } from './Screen'
import { chromeText, Loading, PageTitle } from './shared'

/** A picture file, never a live page: the gallery opens at once. */
const Thumbnail: React.FC<{ src?: string }> = ({ src }) => {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'failed'>('loading')

  // A picture can load before the page is interactive, when `onLoad` is not heard.
  const check = useCallback((image: HTMLImageElement | null) => {
    if (image?.complete) setStatus(image.naturalWidth > 0 ? 'loaded' : 'failed')
  }, [])

  return (
    <div aria-hidden className="relative flex aspect-[16/10] w-full items-center justify-center">
      {src && status !== 'failed' ? (
        <>
          {/* Already made at the size it is shown (scripts/design-system-thumbs.ts). */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt=""
            className="size-full object-cover object-top"
            loading="lazy"
            onError={() => setStatus('failed')}
            onLoad={() => setStatus('loaded')}
            ref={check}
            src={src}
          />
          {status === 'loading' && <Loading />}
        </>
      ) : (
        <span className="px-2 text-center text-[11px] text-neutral-500">Sem miniatura</span>
      )}
    </div>
  )
}

/** Card like the ones of the admin's "add block" drawer: a picture of the block and its name. */
const BlockCard: React.FC<{
  picture?: string
  label: string
  detail?: string
  pressed?: boolean
  onClick: () => void
}> = ({ picture, label, detail, pressed, onClick }) => (
  <div className="group relative">
    <div
      className={cn(
        'overflow-hidden rounded-md border bg-white transition-colors group-hover:border-neutral-500',
        pressed ? 'border-blue-600 ring-2 ring-blue-600' : 'border-neutral-300',
      )}
    >
      <Thumbnail key={picture} src={picture} />
    </div>
    <p className={cn(chromeText, 'mt-1.5 text-[13px] leading-5')}>{label}</p>
    {detail && <p className={cn(chromeText, 'text-[11px] text-neutral-500')}>{detail}</p>}
    {/* On top of the whole card: the picture does not react to the mouse. */}
    <button
      aria-label={label}
      aria-pressed={pressed}
      className="absolute inset-0 rounded-md"
      onClick={onClick}
      type="button"
    />
  </div>
)

const grid = 'grid grid-cols-[repeat(auto-fill,minmax(12rem,1fr))] gap-x-4 gap-y-5'

const countOf = (group: SampleGroup) =>
  group.samples.length > 1 ? `${group.samples.length} variações` : undefined

/** One block: its variants and the chosen one, large. */
type Pictures = Record<string, string>

const Detail: React.FC<{ group: SampleGroup; pictures: Pictures; onBack: () => void }> = ({
  group,
  pictures,
  onBack,
}) => {
  const [id, setID] = useState(group.samples[0].id)
  const [width, setWidth] = useState('1280')

  const sample = group.samples.find((item) => item.id === id) ?? group.samples[0]
  const screen = screens.find((item) => String(item.width) === width) ?? screens[2]

  return (
    <section>
      <button
        className={cn(
          chromeText,
          'mb-3 inline-flex items-center gap-1.5 rounded-md border border-neutral-300 bg-white px-2 py-1 text-xs',
        )}
        onClick={onBack}
        type="button"
      >
        <ArrowLeft aria-hidden className="size-3.5" />
        Todos os blocos
      </button>
      <PageTitle title={group.label} />

      {group.samples.length > 1 && (
        <div aria-label="Variações" className={cn(grid, 'mb-5')} role="group">
          {group.samples.map((item) => (
            <BlockCard
              picture={pictures[item.id]}
              key={item.id}
              label={item.label}
              onClick={() => setID(item.id)}
              pressed={sample.id === item.id}
            />
          ))}
        </div>
      )}

      <div className={cn(chromeText, 'mb-3 flex flex-col gap-2')}>
        <Options
          label="Tela"
          onChange={setWidth}
          options={screens.map((item) => ({
            value: String(item.width),
            label: `${item.label} ${item.width}`,
          }))}
          value={width}
        />
        {group.usage && (
          <p className="text-xs">
            <strong>Quando usar:</strong> {group.usage}
          </p>
        )}
      </div>
      <Screen address={sample.id} screen={screen} title={`${group.label}: ${sample.label}`} />
    </section>
  )
}

const plain = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

const Gallery: React.FC<{ groups: SampleGroup[]; pictures: Pictures }> = ({ groups, pictures }) => {
  const [openID, setOpenID] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const open = groups.find((group) => group.id === openID)

  if (open) {
    return <Detail group={open} key={open.id} onBack={() => setOpenID(null)} pictures={pictures} />
  }

  const found = groups.filter((group) => plain(group.label).includes(plain(search.trim())))

  return (
    <section>
      <PageTitle description="Clique em um bloco para ver as variações." title="Blocos" />
      <label
        className={cn(
          chromeText,
          'mb-5 flex items-center gap-2 rounded-md border border-neutral-300 bg-white px-3',
        )}
      >
        <Search aria-hidden className="size-4 text-neutral-500" />
        <span className="sr-only">Procurar um bloco</span>
        <input
          className="h-10 w-full bg-transparent text-sm outline-none"
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Procurar um bloco"
          type="search"
          value={search}
        />
      </label>
      {found.length === 0 ? (
        <p className="text-xs text-neutral-500" role="status">
          Nenhum bloco com esse nome.
        </p>
      ) : (
        <div className={grid}>
          {found.map((group) => (
            <BlockCard
              picture={pictures[group.samples[0].id]}
              detail={countOf(group)}
              key={group.id}
              label={group.label}
              onClick={() => setOpenID(group.id)}
            />
          ))}
        </div>
      )}
    </section>
  )
}

/** The catalog page of the examples. */
export const examplesPage = (groups: SampleGroup[], pictures: Pictures) => ({
  id: 'examples',
  label: 'Blocos',
  inspect: false,
  View: function ExamplesPage() {
    return <Gallery groups={groups} pictures={pictures} />
  },
})
