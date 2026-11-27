# Portafolio personal en React

Proyecto integrador del curso de Desarrollo Web Front-End (HTML, CSS, JavaScript y React).
Portafolio de una sola página, responsive (375 / 768 / 1024 px), cuyos datos se leen desde un
archivo JSON externo con estados de carga y error.

## Tecnologías

- **React 19** + **Vite** (componentes y herramienta de desarrollo)
- **Tailwind CSS v4** (única librería CSS del proyecto)
- Datos en `public/profile.json`, consumidos con `fetch` (no con `import`)

## Cómo ejecutarlo

Requiere Node.js 20.19 o superior.

```bash
npm install
npm run dev       # servidor de desarrollo en http://localhost:5173
npm run build     # genera la carpeta dist/
npm run preview   # sirve el build para probarlo tal como se publica
```

## Estructura

```
public/
  profile.json      # datos del perfil (el único archivo que editas para cambiar textos)
  avatar.png        # imagen del elemento 7 (PNG vertical con fondo transparente)
  favicon.svg
  robots.txt
src/
  App.jsx           # decide qué mostrar: carga, error o la página
  hooks/useProfile.js
  components/
    Header.jsx      # elementos 1, 2 y 3 (+ menú móvil)
    Hero.jsx        # elementos 4 al 10
    Button.jsx      # estilo destacado compartido por los botones 9 y 10
    LoadingState.jsx
    ErrorState.jsx
  index.css         # Tailwind + tokens de color y tipografía
```

## Personalízalo

1. Edita `public/profile.json`: marca, nombre, ciudad, tres skills, descripción,
   URL de LinkedIn y número de WhatsApp (indicativo del país + número, sin `+` ni espacios).
2. Cambia `public/avatar.png` por tu foto o tu personaje generado con IA
   (vertical, fondo transparente) y actualiza `image.alt` en el JSON.
3. Ajusta `<title>` y las metaetiquetas de `index.html` con tu nombre.
4. Cambia los colores y la tipografía en `@theme` de `src/index.css`.

## Cómo comprobar los estados de carga y error en vivo

El hook `useProfile` acepta dos parámetros en la URL, pensados para la sustentación:

| URL | Qué se ve |
| --- | --- |
| `/?delay=3000` | Estado de carga durante 3 segundos (esqueleto + "Cargando perfil…") |
| `/?error=1` | Estado de error con mensaje y botón **Reintentar** (pide un archivo inexistente → 404) |

También puedes verlo con las herramientas del navegador: *Network → Throttling → Slow 3G* para la
carga, o *Network → Block request URL* sobre `profile.json` para el error.

## Decisiones técnicas

- **Tailwind CSS** y no Bootstrap: permite construir la maquetación con clases utilitarias sin
  escribir CSS aparte, y los puntos de quiebre (`md` = 768 px, `lg` = 1024 px) coinciden con los
  anchos de evaluación.
- **Un hook para los datos** (`useProfile`): separa la lógica de carga de la presentación y devuelve
  `loading`, `success` o `error`. Cancela la petición con `AbortController` al desmontar y valida que
  el JSON tenga los campos necesarios.
- **Estado de carga como esqueleto** con la misma estructura de la página, para que el contenido no
  "salte" al llegar los datos; **estado de error** con mensaje claro y reintento sin recargar.
- **Una sola imagen, una sola cuadrícula**: en móvil y tablet el contenido va en una columna y la
  imagen queda al final anclada a la base; en escritorio pasa a tres columnas con la imagen al centro.
- **Semántica y SEO**: `header`, `nav`, `main`, `section`, un único `h1`, `alt` en la imagen,
  `lang="es"`, descripción y Open Graph, y enlaces externos con `rel="noopener noreferrer"`.

## Qué mejoraría con más tiempo

- Secciones reales de *Servicios* y *Proyectos* con enrutamiento (hoy sus enlaces son `#`).
- Imagen Open Graph propia y optimizada (WebP/AVIF).
- Pruebas automáticas de los estados de carga y error.
- Modo claro/oscuro y versión en inglés.

## Despliegue

El repositorio está listo para importarse en Vercel (Framework Preset: **Vite**; build
`npm run build`; salida `dist`). Cada `git push` a `main` publica una nueva versión.
