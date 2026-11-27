import { useState } from 'react'

const pill =
  'inline-flex items-center rounded-full bg-crema px-4 py-2 text-[0.65rem] font-bold tracking-widest text-fondo-900 uppercase transition hover:bg-white'

/**
 * Elementos 1, 2 y 3: marca personal, menú de navegación y botón a LinkedIn.
 * En móvil el menú se pliega en un botón de hamburguesa.
 */
export default function Header({ brand, linkedinUrl, whatsappUrl }) {
  const [abierto, setAbierto] = useState(false)

  const enlaces = [
    { label: 'Inicio', href: '#' },
    { label: 'Servicios', href: '#' },
    { label: 'Contacto', href: whatsappUrl, externo: true },
  ]

  const propsExternos = (externo) =>
    externo ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  return (
    <header className="relative z-20">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-5 py-5 md:grid md:grid-cols-[1fr_auto_1fr] md:px-8">
        {/* 1. Marca personal */}
        <a
          href="#"
          className="justify-self-start text-sm font-bold tracking-wider text-crema uppercase md:text-base"
        >
          {brand}
        </a>

        {/* 2. Menú de navegación (tablet y escritorio) */}
        <nav aria-label="Navegación principal" className="hidden md:block">
          <ul className="flex items-center text-[0.7rem] font-bold tracking-widest text-crema uppercase">
            {enlaces.map((enlace, i) => (
              <li key={enlace.label} className="flex items-center">
                {i > 0 && (
                  <span aria-hidden="true" className="mx-3 text-crema/40">
                    /
                  </span>
                )}
                <a
                  href={enlace.href}
                  {...propsExternos(enlace.externo)}
                  className="transition hover:text-acento"
                >
                  {enlace.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          {/* 3. Botón a LinkedIn */}
          <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className={pill}>
            LinkedIn
          </a>

          {/* Hamburguesa (solo móvil) */}
          <button
            type="button"
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full text-crema transition hover:bg-crema/10 md:hidden"
            aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            onClick={() => setAbierto((v) => !v)}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {abierto ? (
                <path d="M6 6l12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {abierto && (
        <nav
          id="menu-movil"
          aria-label="Navegación principal"
          className="absolute inset-x-5 top-full rounded-2xl border border-crema/15 bg-fondo-900/95 p-2 shadow-xl shadow-black/30 backdrop-blur md:hidden"
        >
          <ul>
            {enlaces.map((enlace) => (
              <li key={enlace.label}>
                <a
                  href={enlace.href}
                  {...propsExternos(enlace.externo)}
                  onClick={() => setAbierto(false)}
                  className="block rounded-xl px-4 py-3 text-xs font-bold tracking-widest text-crema uppercase hover:bg-crema/10"
                >
                  {enlace.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
