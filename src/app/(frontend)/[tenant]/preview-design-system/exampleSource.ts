import { find } from '@/lib/cms'
import { usageOf } from '@/lib/designSystem/components'
import type { HelpPaths } from '@/lib/designSystem/examples'
import { hasFlatHelp } from '@/lib/helpStyle'
import { categoryPath, questionPath } from '@/lib/uber-help'
import { pathsOf } from '@/lib/urlStyle'
import type { Tenant } from '@/payload-types'

/** Every published page, the home first. */
export const publishedPages = async (tenant: string) => {
  const { docs } = await find('pages', {
    tenant,
    draft: false,
    limit: 200,
    sort: 'slug',
    tags: ['pages_home'],
  })
  return docs.sort((a, b) => Number(b.slug === 'home') - Number(a.slug === 'home'))
}

/** Pages whose content feeds the examples: all of them, or the home alone (see `inUse`). */
export const examplePages = async (tenant: Tenant) => {
  const pages = await publishedPages(tenant.slug)
  return usageOf(tenant.themePreset)?.homeOnly
    ? pages.filter((page) => page.slug === 'home')
    : pages
}

/** The first help theme and question, for the help center examples. */
export const helpExamples = async (tenant: Tenant) => {
  const paths = pathsOf(tenant)
  const { docs: topics } = await find('help-topics', {
    tenant: tenant.slug,
    depth: 1,
    limit: 200,
    sort: 'order',
    tags: ['help'],
  })
  if (topics.length === 0) return null

  const help: HelpPaths = { index: paths.helpIndex() }
  if (hasFlatHelp(tenant)) {
    // One list with categories and its own search page.
    const [categories, questions] = await Promise.all([
      find('help-categories', { tenant: tenant.slug, limit: 1, sort: 'order', tags: ['help'] }),
      find('faqs', { tenant: tenant.slug, limit: 20, tags: ['faqs', 'help'] }),
    ])
    const category = categories.docs[0]?.slug
    const question = questions.docs.find((faq) => faq.slug)?.slug
    if (category) help.category = categoryPath(category)
    if (question) help.question = questionPath(question)
    help.search = `${questionPath('busca')}?q=conta`
  } else {
    for (const topic of topics) {
      const question = topic.faqs?.find((faq) => typeof faq === 'object' && faq.slug)
      if (!topic.slug || typeof question !== 'object' || !question.slug) continue
      help.topic = paths.helpTopic(topic.slug)
      help.question = paths.helpQuestion(topic.slug, question.slug)
      break
    }
  }

  return { help, topics }
}
