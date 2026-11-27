/** Botón destacado: se usa igual en "Contáctame" y "Ver mis proyectos". */
const estilo =
  'inline-flex items-center justify-center rounded-full bg-acento px-5 py-3 text-xs font-bold tracking-widest text-fondo-900 uppercase shadow-lg shadow-black/25 transition hover:-translate-y-0.5 hover:bg-acento-fuerte'

export default function Button({ href, external = false, children }) {
  const extra = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return (
    <a href={href} className={estilo} {...extra}>
      {children}
    </a>
  )
}
