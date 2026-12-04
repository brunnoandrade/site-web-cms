'use client'

/**
 * Friendly fallback for an unexpected render error. Shows nothing technical to the visitor; the
 * real error is logged on the server by `onRequestError` (src/instrumentation.ts), and the
 * `digest` below is the key to find that line in the logs.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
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
  )
}
