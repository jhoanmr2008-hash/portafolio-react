/** Estado de error: explica qué pasó y permite reintentar sin recargar la página. */
export default function ErrorState({ message, onRetry }) {
  return (
    <main className="flex min-h-svh items-center justify-center px-5">
      <section
        role="alert"
        aria-labelledby="error-titulo"
        className="w-full max-w-md rounded-3xl border border-crema/15 bg-black/20 p-8 text-center shadow-xl shadow-black/20"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="mx-auto size-12 text-acento"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
          <path d="M12 9v4" />
          <path d="M12 17h.01" />
        </svg>
        <h1 id="error-titulo" className="mt-4 text-2xl font-bold text-white">
          No pudimos cargar el perfil
        </h1>
        <p className="mt-2 text-sm text-crema/80">
          Revisa tu conexión e inténtalo de nuevo.
        </p>
        {message && (
          <p className="mt-3 rounded-lg bg-black/25 px-3 py-2 font-mono text-xs text-crema/70">{message}</p>
        )}
        <button
          type="button"
          onClick={onRetry}
          className="mt-6 inline-flex cursor-pointer items-center rounded-full bg-acento px-6 py-3 text-xs font-bold tracking-widest text-fondo-900 uppercase transition hover:bg-acento-fuerte"
        >
          Reintentar
        </button>
      </section>
    </main>
  )
}
