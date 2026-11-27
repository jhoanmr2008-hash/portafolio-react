import Button from './Button.jsx'

const BASE = import.meta.env.BASE_URL

function resolverImagen(src) {
  return /^(https?:)?\/\//.test(src) ? src : `${BASE}${src.replace(/^\//, '')}`
}

/**
 * Elementos 4 al 10.
 * - Móvil y tablet: una sola columna (texto arriba, imagen centrada al final).
 * - Escritorio (>= 1024 px): tres columnas; la imagen va al centro anclada a la base.
 */
export default function Hero({ profile, whatsappUrl }) {
  const { name, available, city, skills, description, image } = profile
  const estado = `${available ? 'Disponible' : 'No disponible'} · ${city}`

  return (
    <main className="flex flex-1">
      <section
        aria-labelledby="titular"
        className="mx-auto grid w-full max-w-6xl grid-cols-1 grid-rows-[auto_auto_1fr] gap-y-6 px-5 pt-4 md:px-8 lg:grid-cols-[1fr_minmax(0,22rem)_1fr] lg:grid-rows-1 lg:gap-x-8"
      >
        {/* Columna izquierda: estado, titular, skills y contacto */}
        <div className="lg:self-center lg:pb-16">
          {/* 4. Estado y ciudad */}
          <p className="inline-flex items-center gap-2 rounded-full border border-crema/20 bg-crema/10 px-3 py-1.5 text-[0.65rem] font-bold tracking-widest text-crema/90 uppercase">
            <span
              aria-hidden="true"
              className={`size-1.5 rounded-full ${available ? 'bg-acento' : 'bg-crema/50'}`}
            />
            {estado}
          </p>

          {/* 5. Titular principal (único h1) */}
          <h1
            id="titular"
            className="mt-5 text-4xl/[1.05] font-bold tracking-tight text-balance break-words text-white uppercase sm:text-5xl/[1.05] md:max-w-md lg:max-w-none lg:text-5xl/[1.05]"
          >
            Hola, soy {name}.
          </h1>

          {/* 6. Skills principales (exactamente tres) */}
          <h2 className="mt-6 text-[0.65rem] font-bold tracking-[0.2em] text-acento uppercase">
            Skills principales
          </h2>
          <ul className="mt-2 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-crema/40 px-3.5 py-1.5 text-[0.7rem] font-bold tracking-widest text-crema uppercase"
              >
                {skill}
              </li>
            ))}
          </ul>

          {/* 10. Botón de contacto (WhatsApp) */}
          <div className="mt-6">
            <Button href={whatsappUrl} external>
              Contáctame
            </Button>
          </div>
        </div>

        {/* Columna derecha: descripción y proyectos */}
        <div className="lg:col-start-3 lg:row-start-1 lg:self-end lg:pb-16">
          {/* 8. Descripción breve */}
          <p className="max-w-sm text-sm/relaxed text-crema/85">{description}</p>

          {/* 9. Botón de proyectos */}
          <div className="mt-4">
            <Button href="#">Ver mis proyectos</Button>
          </div>
        </div>

        {/* 7. Imagen: centrada y anclada a la base */}
        <figure className="mt-10 flex items-end justify-center self-end lg:col-start-2 lg:row-start-1 lg:mt-0">
          <img
            src={resolverImagen(image.src)}
            alt={image.alt}
            width={image.width ?? 800}
            height={image.height ?? 1000}
            fetchPriority="high"
            className="block h-auto w-56 max-w-full object-contain object-bottom sm:w-64 lg:w-full"
          />
        </figure>
      </section>
    </main>
  )
}
