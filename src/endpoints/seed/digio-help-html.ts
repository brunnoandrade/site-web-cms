/**
 * Prepares the HTML of the current help center (pasted from a visual editor: inline styles, spans,
 * divs, loose text) for the Lexical converter. Text, lists, links and images are kept.
 */
import { JSDOM } from 'jsdom'

const BLOCKS = new Set(['P', 'OL', 'UL'])

export const cleanHelpHtml = (html: string): string => {
  const { document, Node } = new JSDOM(`<!doctype html><body>${html}</body>`).window
  const { body } = document
  const all = (selector: string) => [...body.querySelectorAll(selector)]
  const unwrap = (element: Element) => element.replaceWith(...element.childNodes)

  all('span, font').forEach(unwrap)
  // A div with only inline content is a paragraph; one wrapping blocks just goes away.
  for (const div of all('div').reverse()) {
    if ([...div.children].some((child) => BLOCKS.has(child.tagName))) unwrap(div)
    else {
      const p = document.createElement('p')
      p.append(...div.childNodes)
      div.replaceWith(p)
    }
  }

  // Loose text and inline elements between blocks become paragraphs.
  let paragraph: HTMLElement | null = null
  for (const node of [...body.childNodes]) {
    if (node.nodeType === Node.ELEMENT_NODE && BLOCKS.has((node as Element).tagName)) {
      paragraph = null
      continue
    }
    if (!paragraph) {
      paragraph = document.createElement('p')
      body.insertBefore(paragraph, node)
    }
    paragraph.append(node)
  }

  // An image is a block in the editor: it goes after the paragraph or list that holds it, and the
  // text that followed it continues in a new paragraph.
  for (const img of all('img')) {
    const block = [...body.children].find((child) => child !== img && child.contains(img))
    if (!block) continue
    if (block.tagName === 'P') {
      const range = document.createRange()
      range.setStartAfter(img)
      range.setEndAfter(block.lastChild!)
      const rest = document.createElement('p')
      rest.append(range.extractContents())
      block.after(img, rest)
    } else {
      block.after(img)
    }
  }

  for (const element of all('*')) {
    element.removeAttribute('style')
    element.removeAttribute('class')
  }
  for (const p of all('p')) {
    if (!p.textContent?.trim() && !p.querySelector('img')) p.remove()
  }

  return body.innerHTML
}

/** Visible text without any spacing, to check that a conversion lost nothing. */
export const htmlText = (html: string): string =>
  (new JSDOM(`<!doctype html><body>${html}</body>`).window.document.body.textContent ?? '').replace(
    /\s+/g,
    '',
  )

export const lexicalPlainText = (node: unknown): string => {
  const { text, children, root } = (node ?? {}) as {
    text?: string
    children?: unknown[]
    root?: unknown
  }
  if (root) return lexicalPlainText(root)
  return `${text ?? ''}${(children ?? []).map(lexicalPlainText).join('')}`.replace(/\s+/g, '')
}
