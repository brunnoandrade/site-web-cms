import type { NextRequest } from 'next/server'

import { resolveTenant } from '@/lib/tenantResolver'
import { getTenant } from '@/lib/cms'
import { suggestQuestions } from '@/lib/faqSuggestions'
import { hasFlatHelp } from '@/lib/helpStyle'
import { questionPath, searchFaqs } from '@/lib/uber-help'

const LIMIT = 5

const headers = { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300' }

/**
 * Suggestions for the help center search box. Flat structure: the first questions (in the CMS
 * order) whose text or answer contains every word typed. Topics structure: every question whose
 * title contains the text (see `matchQuestions`). The property comes from the request host.
 */
export async function GET(req: NextRequest): Promise<Response> {
  const query = (req.nextUrl.searchParams.get('q') ?? '').trim().slice(0, 100)
  const tenant = await resolveTenant(
    req.headers.get('x-forwarded-host') ?? req.headers.get('host') ?? '',
  )
  if (!tenant || !query) return Response.json({ items: [] })

  const property = await getTenant(tenant.slug)
  if (!property) return Response.json({ items: [] })
  if (!hasFlatHelp(property)) {
    return Response.json({ items: await suggestQuestions(tenant.slug, query) }, { headers })
  }

  const faqs = await searchFaqs(tenant.slug, query)
  return Response.json(
    {
      items: faqs.slice(0, LIMIT).map(({ question, slug }) => ({
        question,
        slug,
        label: question,
        href: questionPath(slug!),
      })),
    },
    { headers },
  )
}
