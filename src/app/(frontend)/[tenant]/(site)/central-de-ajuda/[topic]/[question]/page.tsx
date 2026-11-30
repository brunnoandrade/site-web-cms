import type { Metadata } from 'next'
import { helpQuestionPath } from '@/routes'
import { notFound } from 'next/navigation'
import React from 'react'

import { AnswerArticle } from '@/components/HelpCenter'
import { findOne } from '@/lib/cms'
import { requireHelpTopic, topicQuestions } from '@/lib/help'
import { requireTenant } from '@/lib/tenant'

type Args = { params: Promise<{ tenant: string; topic: string; question: string }> }

export function generateStaticParams() {
  return []
}

const load = async ({ params }: Args) => {
  const { tenant: tenantSlug, topic: topicSlug, question: questionSlug } = await params
  const tenant = await requireTenant(tenantSlug)
  const topic = await requireHelpTopic(tenant.slug, topicSlug)
  const questions = topicQuestions(topic)
  const listed = questions.find((item) => item.slug === decodeURIComponent(questionSlug))
  if (!listed) notFound()
  // Read on its own: inside the topic the images of the answer come only as IDs.
  const faq = await findOne('faqs', {
    tenant: tenant.slug,
    depth: 1,
    tags: ['faqs', 'help'],
    where: { id: { equals: listed.id } },
  })
  if (!faq) notFound()
  return { tenant, topic, questions, faq }
}

export default async function HelpQuestionPage(args: Args) {
  const { topic, questions, faq } = await load(args)
  return <AnswerArticle faq={faq} questions={questions} topic={topic} />
}

export async function generateMetadata(args: Args): Promise<Metadata> {
  const { tenant, topic, faq } = await load(args)
  return {
    title: `${faq.question} | ${topic.title} | ${tenant.name}`,
    alternates: { canonical: `${tenant.siteUrl}${helpQuestionPath(topic.slug, faq.slug!)}` },
  }
}
