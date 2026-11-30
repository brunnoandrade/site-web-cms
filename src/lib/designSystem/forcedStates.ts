/**
 * Shows hover, pressed and focus statically, like the variants of a design file: every CSS rule of
 * the page that uses one of these pseudo-classes gets a copy that also applies to an element with
 * `data-force="hover"` (and so on). Only the catalog samples carry the attribute.
 */
export const forcedStates = ['hover', 'active', 'focus-visible'] as const
export type ForcedState = (typeof forcedStates)[number]

// Not preceded by "\": `.hover\:underline` is a class name, not a pseudo-class.
const pseudoClass = new RegExp(`(?<!\\\\):(${forcedStates.join('|')})(?![\\w-])`, 'g')
// Tailwind wraps hover in this query, which is false on touch screens.
const hoverQuery = /@media \(hover: ?hover\)/g

export const usesState = (css: string): boolean => css.search(pseudoClass) >= 0

export const forceCSS = (css: string): string =>
  css.replace(pseudoClass, '[data-force~="$1"]').replace(hoverQuery, '@media all')

type Rule = { cssText: string; selectorText?: string; cssRules?: ArrayLike<Rule> }

/** Copy of a rule limited to what depends on a state; empty when nothing does. */
export const mirrorRule = (rule: Rule): string => {
  if (rule.selectorText && usesState(rule.selectorText)) return forceCSS(rule.cssText)

  const children = Array.from(rule.cssRules ?? [])
    .map(mirrorRule)
    .filter(Boolean)
  if (children.length === 0) return ''

  const header = rule.cssText.slice(0, rule.cssText.indexOf('{'))
  return forceCSS(`${header}{${children.join('\n')}}`)
}
