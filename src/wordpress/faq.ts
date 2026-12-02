import { JSDOM } from 'jsdom'

export type FaqItem = { question: string; answer: string }

export type FaqResult = {
  items: FaqItem[]
  /** JSON-LD blocks that could not be read: their content would be lost. */
  invalid: number
}

type JsonLdNode = {
  '@type'?: unknown
  '@graph'?: unknown
  mainEntity?: unknown
  name?: unknown
  acceptedAnswer?: { text?: unknown }
}

const nodesOf = (value: unknown): JsonLdNode[] => {
  if (Array.isArray(value)) return value.flatMap(nodesOf)
  if (!value || typeof value !== 'object') return []
  const node = value as JsonLdNode
  return [node, ...nodesOf(node['@graph'])]
}

/**
 * Questions and answers of the `FAQPage` JSON-LD that WordPress authors paste into the post
 * content. The editor conversion drops `<script>`, so they are read before it and stored in the
 * post's `faq` field, from which the site generates the structured data again.
 */
export function extractFaq(html: string): FaqResult {
  const { document } = new JSDOM(`<!doctype html><body>${html}</body>`).window
  const text = (value: unknown): string => {
    if (typeof value !== 'string') return ''
    // Answers may carry markup and entities: keep the plain text only.
    const element = document.createElement('template')
    element.innerHTML = value
    return (element.content.textContent ?? '').replace(/\s+/g, ' ').trim()
  }

  const items: FaqItem[] = []
  let invalid = 0
  for (const script of document.querySelectorAll('script[type="application/ld+json"]')) {
    let data: unknown
    try {
      // Hand-written JSON often has line breaks inside strings, which JSON.parse rejects.
      data = JSON.parse((script.textContent ?? '').replace(/[\u0000-\u001f]+/g, ' '))
    } catch {
      invalid++
      continue
    }
    for (const node of nodesOf(data)) {
      if (node['@type'] !== 'FAQPage') continue
      for (const entry of nodesOf(node.mainEntity)) {
        const question = text(entry.name)
        const answer = text(entry.acceptedAnswer?.text)
        if (question && answer) items.push({ question, answer })
      }
    }
  }
  return { items, invalid }
}
