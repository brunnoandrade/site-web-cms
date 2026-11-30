import { hasFlatHelp } from '@/lib/helpStyle'
import type { Metadata } from 'next'
import { helpTopicPath } from '@/routes'
import React from 'react'

import { HelpHero, ThemeQuestions } from '@/components/HelpCenter'
import { JsonLd } from '@/components/JsonLd'
import { QuestionArticle, HelpBackBar } from '@/components/UberHelp'
import { breadcrumbNode, qaPageNode } from '@/lib/jsonld'
import { requireHelpTopic, topicQuestions } from '@/lib/help'
import { categoryPath, getCategoryFaqs, getFaq, helpIndexHref, questionPath } from '@/lib/uber-help'
import { notFound } from 'next/navigation'
import { requireTenant } from '@/lib/tenant'
import { texts } from '@/lib/texts'
import { buildMetadata, collapse, lexicalText } from '@/utilities/seo'

type Args = { params: Promise<{ tenant: string; topic: string }> }

export function generateStaticParams() {
  return []
}

export default async function HelpTopicPage({ params }: Args) {
  const { tenant: tenantSlug, topic: topicSlug } = await params
  const tenant = await requireTenant(tenantSlug)

  // Uber Conta: the URL is the question itself (/central-de-ajuda/<pergunta>/).
  if (hasFlatHelp(tenant)) {
    const faq = await getFaq(tenant.slug, decodeURIComponent(topicSlug))
    if (!faq) notFound()
    const category = typeof faq.category === 'object' ? faq.category : null
    const related = category
      ? (await getCategoryFaqs(tenant.slug, category.id)).filter(
          (item) => item.id !== faq.id && item.slug,
        )
      : []
    return (
      <>
        <HelpBackBar
          back={category ? categoryPath(category.slug!) : helpIndexHref}
          items={[
            { label: texts.crumbHelp, href: helpIndexHref },
            ...(category ? [{ label: category.title, href: categoryPath(category.slug!) }] : []),
            { label: faq.question },
          ]}
        />
        <QuestionArticle faq={faq} related={related} />
        <JsonLd
          data={[
            breadcrumbNode(tenant, [
              { name: texts.crumbHome, path: '/' },
              { name: texts.crumbHelp, path: helpIndexHref },
              ...(category ? [{ name: category.title, path: categoryPath(category.slug!) }] : []),
              { name: faq.question },
            ]),
            qaPageNode(tenant, faq, questionPath(faq.slug!)),
          ]}
        />
      </>
    )
  }

  const topic = await requireHelpTopic(tenant.slug, topicSlug)
  const questions = topicQuestions(topic)

  return (
    <>
      <HelpHero titleAs="p" />
      <ThemeQuestions questions={questions} topic={topic} />
    </>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { tenant: tenantSlug, topic: topicSlug } = await params
  const tenant = await requireTenant(tenantSlug)
  if (hasFlatHelp(tenant)) {
    const faq = await getFaq(tenant.slug, decodeURIComponent(topicSlug))
    return buildMetadata({
      tenant,
      path: questionPath(decodeURIComponent(topicSlug)),
      title: faq?.seo?.title || faq?.question,
      // The start of the answer, as the current site does.
      description:
        faq?.seo?.description ||
        (faq
          ? collapse(lexicalText((faq.answer as { root?: unknown })?.root)).slice(0, 160)
          : undefined),
    })
  }
  const topic = await requireHelpTopic(tenant.slug, topicSlug)
  return {
    title: `${topic.title} | Central de Ajuda | ${tenant.name}`,
    description: topic.summary ?? undefined,
    alternates: { canonical: `${tenant.siteUrl}${helpTopicPath(topic.slug)}` },
  }
}
