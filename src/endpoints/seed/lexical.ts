/** Lexical documents and links used by the seeds. */

export const text = (value: string) => ({
  type: 'text',
  detail: 0,
  format: 0,
  mode: 'normal',
  style: '',
  text: value,
  version: 1,
})

/** Lexical document with an optional heading followed by paragraphs. */
export const richText = (
  heading: { tag: 'h1' | 'h2'; text: string } | null,
  ...paragraphs: string[]
) =>
  ({
    root: {
      type: 'root',
      direction: 'ltr',
      format: '',
      indent: 0,
      version: 1,
      children: [
        ...(heading
          ? [
              {
                type: 'heading',
                tag: heading.tag,
                direction: 'ltr',
                format: '',
                indent: 0,
                version: 1,
                children: [text(heading.text)],
              },
            ]
          : []),
        ...paragraphs.map((value) => ({
          type: 'paragraph',
          direction: 'ltr',
          format: '',
          indent: 0,
          textFormat: 0,
          version: 1,
          children: [text(value)],
        })),
      ],
    },
  }) as never

export const custom = (label: string, url: string) => ({ type: 'custom' as const, label, url })
