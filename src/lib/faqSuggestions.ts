import 'server-only'

import { find, getTenant } from './cms'
import { matchQuestions, type FaqSuggestion, type SearchableQuestion } from './faqSearch'
import { pathsOf } from './urlStyle'

/**
 * Suggestions of the help center box for a property with the topics structure. Only questions
 * listed in a published topic have a page, so only those are suggested.
 */
export const suggestQuestions = async (
  tenantSlug: string,
  query: string,
): Promise<FaqSuggestion[]> => {
  const tenant = await getTenant(tenantSlug)
  if (!tenant) return []
  // Only the fields the list needs: the answers would not fit in the data cache.
  const [topics, faqs] = await Promise.all([
    find('help-topics', {
      tenant: tenantSlug,
      depth: 0,
      limit: 200,
      pagination: false,
      tags: ['help'],
      select: { title: true, slug: true, faqs: true },
    }),
    find('faqs', {
      tenant: tenantSlug,
      depth: 0,
      limit: 2000,
      pagination: false,
      tags: ['faqs', 'help'],
      select: { question: true, slug: true },
    }),
  ])
  const urls = pathsOf(tenant)
  const byId = new Map(faqs.docs.map((faq) => [faq.id, faq]))
  const items: SearchableQuestion[] = topics.docs.flatMap((topic) =>
    (topic.faqs ?? []).flatMap((ref) => {
      const faq = byId.get(typeof ref === 'object' ? ref.id : ref)
      return faq?.slug
        ? [
            {
              topic: topic.title,
              question: faq.question,
              href: urls.helpQuestion(topic.slug, faq.slug),
            },
          ]
        : []
    }),
  )
  return matchQuestions(items, query)
}
