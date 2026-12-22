type Appearance = 'default' | 'outline' | 'link' | null | undefined

/**
 * "Aparência" of the links of a hero: Padrão (the hero's own button), Contorno (outline button) and
 * Link (underlined text). Each hero passes what its "Padrão" button looks like.
 */
export const heroLinkAppearance = <T extends string>(
  appearance: Appearance,
  standard: T,
): T | 'outline' | 'inline' =>
  appearance === 'outline' ? 'outline' : appearance === 'link' ? 'inline' : standard

/** The link inside the legal note: a text link unless the editor picked a button look. */
export const disclaimerLinkAppearance = (
  appearance: Appearance,
): 'accent' | 'outline' | 'inline' =>
  appearance === 'outline' ? 'outline' : appearance === 'default' ? 'accent' : 'inline'

/** Classes of a hero link shown as underlined text: centered with the buttons next to it, one line. */
export const heroTextLinkClass =
  'inline-flex items-center gap-2 whitespace-nowrap font-semibold underline underline-offset-4 text-base max-lg:text-sm'

/** Classes of the legal note link: `textClass` for the text look, a small button otherwise. */
export const disclaimerLinkClass = (appearance: Appearance, textClass: string): string =>
  disclaimerLinkAppearance(appearance) === 'inline'
    ? textClass
    : 'ml-1 h-8 px-3 align-middle text-xs'
