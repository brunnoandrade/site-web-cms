import React from 'react'

/**
 * Text from the CMS with line breaks (`\n`) and **highlighted** parts (rendered with the class
 * given in `highlightClassName`; without it the `**` markers are simply dropped).
 * Empty text renders nothing: drafts and live preview send `null` even for required fields.
 */
export const Lines: React.FC<{
  text: string | null | undefined
  highlightClassName?: string
  breakClassName?: string
}> = ({ text, highlightClassName, breakClassName }) => (
  <>
    {text?.split('\n').map((line, i) => (
      <React.Fragment key={i}>
        {i > 0 && (
          <>
            {breakClassName && ' '}
            <br className={breakClassName} />
          </>
        )}
        {line.split(/(\*\*[^*]+\*\*)/g).map((part, j) =>
          part.startsWith('**') && part.endsWith('**') ? (
            <span key={j} className={highlightClassName}>
              {part.slice(2, -2)}
            </span>
          ) : (
            part
          ),
        )}
      </React.Fragment>
    ))}
  </>
)

/** Paragraphs separated by a blank line. */
export const Paragraphs: React.FC<{ text: string | null | undefined; className?: string }> = ({
  text,
  className,
}) => (
  <>
    {text
      ?.split(/\n\s*\n/)
      .filter(Boolean)
      .map((paragraph, i) => (
        <p key={i} className={className}>
          <Lines text={paragraph} />
        </p>
      ))}
  </>
)
