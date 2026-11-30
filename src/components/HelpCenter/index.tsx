/**
 * Help center of the topics structure (/central-de-ajuda/<topic>/<question>/): same arrangement as
 * the Uber Conta one (components/UberHelp), painted with the property's theme tokens.
 */
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

import type { Faq, HelpTopic } from '@/payload-types'

import { FaqSearch } from '@/components/FaqSearch'
import { Icon } from '@/components/Icon'
import { Picture } from '@/components/Picture'
import RichText from '@/components/RichText'
import { Strip } from '@/components/Strip'
import { helpIndexPath, helpQuestionPath, helpTopicPath } from '@/routes'

/** Dark opening with the search box on its lower edge, half over the next section. */
export const HelpHero: React.FC<{ titleAs?: 'h1' | 'p' }> = ({ titleAs: Title = 'h1' }) => (
  <div className="relative z-20">
    <section
      className="-mt-24 bg-[linear-gradient(115deg,var(--color-navy-900),var(--color-brand-blue))] px-4 pb-20 pt-40 text-center text-white lg:pb-24 lg:pt-48"
      data-header-hero
      data-section-theme="navy"
    >
      <p className="m-0 text-base font-medium text-white/80">Central de Ajuda</p>
      <Title className="m-0 mt-2 text-[2.25rem] font-medium leading-tight tracking-tight !text-white lg:text-[4rem] digio:ds-display-3">
        Qual sua dúvida?
      </Title>
      <p className="m-0 mt-4 text-sm text-white/85 lg:text-base">
        Pesquise sua dúvida ou escolha um dos temas
      </p>
    </section>
    <div className="absolute inset-x-0 top-full -translate-y-1/2 px-4">
      <FaqSearch />
    </div>
  </div>
)

/** The vector icon or the uploaded image in a tile, as chosen in the topic (`iconType`). */
const ThemeIcon: React.FC<{ topic: HelpTopic; className: string; imageClassName?: string }> = ({
  topic,
  className,
  imageClassName = '',
}) => (
  <span
    className={`flex size-12 items-center justify-center rounded-xl transition-colors duration-200 motion-reduce:transition-none lg:size-14 ${className}`}
  >
    {topic.iconType === 'image' ? (
      topic.icon &&
      typeof topic.icon === 'object' && (
        <Picture alt="" className={`size-8 object-contain ${imageClassName}`} image={topic.icon} />
      )
    ) : (
      <Icon className="size-6 lg:size-7" name={topic.iconName ?? undefined} strokeWidth={1.75} />
    )}
  </span>
)

/** One card per theme (icon, name, summary), grouped by help category. */
export const ThemeCards: React.FC<{
  groups: { id: number; slug: string; title: string; topics: HelpTopic[] }[]
}> = ({ groups }) => (
  <div className="bg-lilac-50 pb-16 pt-20 lg:pb-24 lg:pt-24">
    <div className="container">
      {groups.map((group) => (
        <section key={group.id} aria-labelledby={`categoria-${group.slug}`} className="mb-12">
          <h2
            className="mb-6 mt-0 text-xl font-medium text-navy-900 digio:ds-heading-3"
            id={`categoria-${group.slug}`}
          >
            {group.title}
          </h2>
          <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4">
            {group.topics.map((topic) => (
              <li key={topic.id}>
                <Link
                  className="group flex h-full min-h-36 flex-col justify-between gap-6 rounded-2xl bg-white p-5 text-navy-900 no-underline transition-colors duration-200 hover:bg-navy-900 hover:text-white focus-visible:bg-navy-900 focus-visible:text-white motion-reduce:transition-none lg:min-h-48 lg:p-6"
                  href={helpTopicPath(topic.slug)}
                >
                  <ThemeIcon
                    className="bg-lilac-100 text-brand-blue group-hover:bg-white/10 group-hover:text-white group-focus-visible:bg-white/10 group-focus-visible:text-white"
                    imageClassName="group-hover:[filter:brightness(0)_invert(1)] group-focus-visible:[filter:brightness(0)_invert(1)]"
                    topic={topic}
                  />
                  <span>
                    <span className="block text-base font-medium leading-snug lg:text-xl">
                      {topic.title}
                    </span>
                    {topic.summary && (
                      <span className="mt-2 block text-sm opacity-75">{topic.summary}</span>
                    )}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  </div>
)

export type Crumb = { label: string; href?: string }

/** Round back button and the trail "Ajuda > Tema > Pergunta". */
export const HelpTrail: React.FC<{ items: Crumb[]; back: string }> = ({ items, back }) => (
  <nav aria-label="Trilha de navegação" className="container flex items-center gap-5 lg:gap-8">
    <Link
      aria-label="Voltar"
      className="flex size-12 shrink-0 items-center justify-center rounded-full bg-lilac-100 text-navy-900 transition-colors hover:bg-navy-900 hover:text-white motion-reduce:transition-none lg:size-14"
      href={back}
    >
      <ArrowLeft aria-hidden className="size-5" />
    </Link>
    <ol className="m-0 flex list-none flex-wrap items-center gap-3 p-0 text-sm leading-snug text-navy-900 lg:gap-4">
      {items.map((item, i) => (
        <li
          key={i}
          className={`flex items-center gap-3 lg:gap-4 ${i === items.length - 1 && i > 1 ? 'max-lg:hidden' : ''}`}
        >
          {i > 0 && <ChevronRight aria-hidden className="size-3 shrink-0" />}
          {item.href ? (
            <Link className="text-navy-900 no-underline hover:underline" href={item.href}>
              {item.label}
            </Link>
          ) : (
            <span aria-current="page" className="opacity-70">
              {item.label}
            </span>
          )}
        </li>
      ))}
    </ol>
  </nav>
)

/** Theme page: icon, name, text and the questions in a white card. */
export const ThemeQuestions: React.FC<{ topic: HelpTopic; questions: Faq[] }> = ({
  topic,
  questions,
}) => (
  <div className="bg-lilac-50 pb-16 pt-20 lg:pb-24 lg:pt-24">
    <HelpTrail
      back={helpIndexPath}
      items={[{ label: 'Central de Ajuda', href: helpIndexPath }, { label: topic.title }]}
    />
    <div className="container mt-10">
      <ThemeIcon className="mb-5 bg-white text-brand-blue" topic={topic} />
      <h1 className="m-0 text-[1.75rem] font-medium leading-tight text-navy-900 digio:ds-heading-2">
        {topic.title}
      </h1>
      {topic.summary && <p className="mb-0 mt-3 text-navy-900/75">{topic.summary}</p>}
      {topic.content && <RichText className="mt-6" data={topic.content} enableGutter={false} />}
      {questions.length > 0 && (
        <ul className="m-0 mt-8 list-none overflow-hidden rounded-2xl bg-white p-0">
          {questions.map((faq) => (
            <li key={faq.id} className="border-b border-lilac-100 last:border-b-0">
              <Link
                className="group flex min-h-16 items-center justify-between gap-4 px-5 py-4 text-sm font-medium leading-snug text-navy-900 no-underline transition-colors hover:bg-lilac-100 motion-reduce:transition-none lg:px-6 lg:text-base"
                href={helpQuestionPath(topic.slug, faq.slug!)}
              >
                {faq.question}
                <ChevronRight
                  aria-hidden
                  className="size-5 shrink-0 group-hover:text-[var(--button-accent-bg,var(--color-brand-blue))]"
                />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  </div>
)

const RELATED = 9

/** Question page: the answer and "Assuntos relacionados" as a row of cards. */
export const AnswerArticle: React.FC<{ topic: HelpTopic; faq: Faq; questions: Faq[] }> = ({
  topic,
  faq,
  questions,
}) => {
  // The questions that follow this one in the theme, starting over at the end.
  const position = questions.findIndex((item) => item.id === faq.id)
  const related = [...questions.slice(position + 1), ...questions.slice(0, position)].slice(
    0,
    RELATED,
  )
  return (
    <div className="pb-16 pt-8 lg:pt-12">
      <HelpTrail
        back={helpTopicPath(topic.slug)}
        items={[
          { label: 'Central de Ajuda', href: helpIndexPath },
          { label: topic.title, href: helpTopicPath(topic.slug) },
          { label: faq.question },
        ]}
      />
      <article className="container">
        <h1 className="mb-8 mt-10 text-[1.75rem] font-medium leading-tight text-navy-900 digio:ds-display-4 lg:mt-12">
          {faq.question}
        </h1>
        <RichText
          className="!mx-0 !max-w-[56rem] text-navy-900 [&_img]:h-auto [&_img]:max-w-full"
          data={faq.answer}
          enableGutter={false}
        />
      </article>
      {related.length > 0 && (
        <section aria-labelledby="relacionados" className="container mt-12 lg:mt-16">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="m-0 text-base font-medium text-navy-900" id="relacionados">
              Assuntos relacionados
            </h2>
            <Link
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue no-underline hover:underline"
              href={helpTopicPath(topic.slug)}
            >
              Ver todas sobre {topic.title}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
          <Strip
            controlsClassName="!mt-7 max-[767px]:!mt-7 [&>button]:!bg-lilac-100 [&>button]:!text-navy-900 [&>button:disabled]:!text-navy-900/30 [&>button:enabled:hover]:!bg-navy-900 [&>button:enabled:hover]:!text-white"
            gapClassName="gap-4"
            itemClassName="flex min-[992px]:w-[calc((100%-1rem)/2)] min-[1200px]:w-[calc((100%-2rem)/3)]"
            mobileItemClassName="flex w-[17rem]"
            mobileScroll
            primaryControls
          >
            {related.map((item) => (
              <Link
                key={item.id}
                className="group flex min-h-36 w-full items-center justify-between gap-5 rounded-2xl bg-lilac-50 px-6 py-8 text-base font-medium leading-snug text-navy-900 no-underline transition-colors duration-200 hover:bg-navy-900 hover:text-white motion-reduce:transition-none"
                href={helpQuestionPath(topic.slug, item.slug!)}
              >
                {item.question}
                <ArrowRight aria-hidden className="size-5 shrink-0" />
              </Link>
            ))}
          </Strip>
        </section>
      )}
    </div>
  )
}
