'use client'

/**
 * Last resort: an error in the root layout itself, where `error.tsx` cannot render. It replaces
 * the whole document, so it brings its own html and body. The error is already logged on the
 * server by `onRequestError` (src/instrumentation.ts); `digest` is the key to find it.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="pt-BR">
      <body style={{ fontFamily: 'system-ui, sans-serif' }}>
        <main style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
          <h1>Algo deu errado</h1>
          <p>Não foi possível carregar esta página. Tente novamente em instantes.</p>
          {error.digest ? (
            <p style={{ opacity: 0.6, fontSize: '0.8rem' }}>Código: {error.digest}</p>
          ) : null}
          <button type="button" onClick={() => reset()}>
            Tentar novamente
          </button>
        </main>
      </body>
    </html>
  )
}
