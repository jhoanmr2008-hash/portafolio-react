function Bar({ className = '' }) {
  return <div aria-hidden="true" className={`animate-pulse rounded-full bg-crema/15 ${className}`} />
}

/** Estado de carga: esqueleto con la misma estructura de la página final. */
export default function LoadingState() {
  return (
    <div role="status" aria-live="polite" className="flex min-h-svh flex-col">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 md:px-8">
        <Bar className="h-4 w-32" />
        <Bar className="h-8 w-24" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 gap-y-6 px-5 pt-4 md:px-8 lg:grid-cols-[1fr_minmax(0,22rem)_1fr] lg:gap-x-8">
        <div className="lg:self-center lg:pb-16">
          <Bar className="h-7 w-44" />
          <Bar className="mt-6 h-12 w-64 max-w-full rounded-xl" />
          <Bar className="mt-3 h-12 w-48 max-w-full rounded-xl" />
          <div className="mt-8 flex gap-2">
            <Bar className="h-8 w-20" />
            <Bar className="h-8 w-24" />
            <Bar className="h-8 w-16" />
          </div>
          <Bar className="mt-6 h-11 w-36" />
        </div>
        <div className="lg:col-start-3 lg:row-start-1 lg:self-end lg:pb-16">
          <Bar className="h-3 w-full max-w-xs" />
          <Bar className="mt-2 h-3 w-4/5 max-w-xs" />
          <Bar className="mt-6 h-11 w-44" />
        </div>
        <div className="flex flex-col items-center justify-end gap-4 pb-10 pt-6 lg:col-start-2 lg:row-start-1">
          <span className="inline-flex items-center gap-3 text-sm font-medium text-crema/90">
            <span
              aria-hidden="true"
              className="size-5 animate-spin rounded-full border-2 border-crema/30 border-t-acento"
            />
            Cargando perfil…
          </span>
        </div>
      </div>
    </div>
  )
}
