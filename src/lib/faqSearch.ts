/** Question search of the help center box (topics structure): pure, shared by the API and the box. */

export const MIN_QUERY_LENGTH = 3

export type FaqSuggestion = { label: string; question: string; topic?: string; href: string }

const fold = (value: string) =>
  value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim()

/** Splits `text` around the typed term (accents and case ignored): [before, match, after]. */
export const splitMatch = (text: string, query: string): [string, string, string] => {
  // One folded character per character of the (composed) text, so the positions match.
  const plain = (value: string) =>
    Array.from(value.normalize('NFC'), (char) => char.normalize('NFD')[0]!.toLowerCase()).join('')
  const composed = text.normalize('NFC')
  const term = plain(query.trim())
  const start = term ? plain(composed).indexOf(term) : -1
  if (start < 0) return [composed, '', '']
  const end = start + term.length
  return [composed.slice(0, start), composed.slice(start, end), composed.slice(end)]
}

export type SearchableQuestion = { topic: string; question: string; href: string }

/**
 * As on the current site: from 3 characters on, every question whose title contains the typed text
 * (accents and case ignored), shown as "Topic: question" in alphabetical order.
 */
export const matchQuestions = (items: SearchableQuestion[], query: string): FaqSuggestion[] => {
  const term = fold(query)
  if (term.length < MIN_QUERY_LENGTH) return []
  return items
    .filter((item) => fold(item.question).includes(term))
    .map((item) => ({ ...item, label: `${item.topic}: ${item.question}` }))
    .sort((a, b) => a.label.localeCompare(b.label, 'pt-BR'))
}
